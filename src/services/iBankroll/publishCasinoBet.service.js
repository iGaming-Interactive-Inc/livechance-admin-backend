'use strict'

import db from '../../db/models/index.js'
import { IBankrollPublishError } from '../../errors/iBankroll.error.js'
import kafkaProducer from '../../libs/kafkaProducer.js'
import Logger from '../../libs/logger.js'
import { validateAmounts, validateIdentifiers, validateTimestamp } from './validators/casinoBetValidator.js'
import { v5 as uuidv5, validate as uuidValidate } from 'uuid'
import { logIBankrollCasinoPayload } from './logIBankrollCasinoPayload.service.js'

/**
 * Publish a single casino bet to iBankroll Kafka
 * @param {object} params - Casino bet parameters
 * @param {string} params.roundId - Round ID (bet_id, can be reused)
 * @param {string} params.transactionId - Transaction UUID (id, unique)
 * @param {number} params.userId - User ID
 * @param {number} params.amount - Bet amount (0 for free spins)
 * @param {number} params.payout - Payout amount (0 for losses)
 * @param {string} params.currencyCode - Currency code (ISO 4217)
 * @param {number} params.timestamp - Unix timestamp in seconds
 * @param {string} params.gameName - Game name
 * @param {string} params.provider - Provider name (AtomicRoulette, TequityGames, VegasSoftware)
 * @param {string} params.gameType - Game type (roulette, slots, etc.)
 * @param {object} params.metadata - Additional metadata
 * @returns {Promise<object>} - Kafka publish result
 */
export const publishCasinoBet = async ({
  roundId,
  transactionId,
  userId,
  amount,
  payout,
  currencyCode,
  timestamp,
  gameName,
  provider,
  gameType,
  metadata = {},
  active = true,
  status = 'settled',
  edge,
  provider_type,
  balance_before = 0,
  balance_after = 0
}) => {
  try {
    // For VegasSoftware, ensure `transactionId` is a UUID. If not, derive a deterministic UUID v5 from roundId + original transactionId
    const isVegas = provider === 'VegasSoftware'
    const sanitizedTransactionId = (isVegas && !uuidValidate(transactionId))
      ? uuidv5(`${provider}|${roundId}|${transactionId}`, uuidv5.DNS)
      : transactionId

    // Validate identifiers
    validateIdentifiers(roundId, sanitizedTransactionId)

    // Validate timestamp
    validateTimestamp(timestamp)

    // Validate amounts
    validateAmounts(amount, payout)

    // Fetch user data
    const user = await db.User.findByPk(userId, {
      attributes: ['id', 'userName', 'email', 'whitelisted']
    })

    if (!user) {
      throw new IBankrollPublishError(`User not found: ${userId}`)
    }

    // Build casino bet message (client-livechance-bets schema)
    const casinoBetMessage = {
      bet_id: roundId,
      id: sanitizedTransactionId,
      user_id: userId,
      username: user.userName || user.email || `user_${userId}`,
      amount,
      payout,
      currency: currencyCode,
      bet_placed_unix_timestamp: timestamp,
      game_name: gameName,
      provider,
      type: gameType, // renamed from game_type
      active,
      status,
      edge,
      provider_type,
      balance_before,
      balance_after,
      metadata: {
        ...metadata,
        round_closed: metadata.round_closed ?? true,
        is_free_spin: amount === 0,
        provider_response: metadata.provider_response || null
      }
    }

    console.log('✌️Built casino bet message:', JSON.stringify(casinoBetMessage, null, 2))

    // Always log to DB first, regardless of Kafka publish outcome
    logIBankrollCasinoPayload({
      topic: 'client-livechance-bets',
      key: 'casino',
      payload: casinoBetMessage,
      whitelisted: typeof user?.whitelisted === 'boolean' ? user.whitelisted : null
    })

    // Publish to Kafka (DB log is already saved above)
    let kafkaResult = null
    try {
      kafkaResult = await kafkaProducer.publish('client-livechance-bets', 'casino', casinoBetMessage)
      Logger.info('Casino bet published successfully:', {
        bet_id: roundId,
        id: sanitizedTransactionId,
        kafka_result: kafkaResult
      })
    } catch (kafkaError) {
      Logger.error('Failed to publish casino bet to Kafka (DB log was already saved):', {
        error: kafkaError.message,
        roundId,
        transactionId
      })
      throw new IBankrollPublishError(
        `Failed to publish casino bet to Kafka: ${kafkaError.message}`,
        kafkaError
      )
    }

    return {
      success: true,
      message: 'Casino bet published to iBankroll',
      bet_id: roundId,
      id: sanitizedTransactionId,
      kafka_result: kafkaResult
    }
  } catch (error) {
    if (error instanceof IBankrollPublishError) {
      throw error
    }

    Logger.error('Failed to publish casino bet to iBankroll:', {
      error: error.message,
      stack: error.stack,
      roundId,
      transactionId
    })

    throw new IBankrollPublishError(
      `Failed to publish casino bet: ${error.message}`,
      error
    )
  }
}

/**
 * Publish casino bet from database transaction record
 * @param {object} casinoTransaction - Casino transaction model instance
 * @param {object} options - Additional options
 * @returns {Promise<object>} - Kafka publish result
 */
export const publishCasinoBetFromTransaction = async (casinoTransaction, options = {}) => {
  console.log('✌️options --->', options)
  console.log('publishCasinoBetFromTransaction called with transaction:', casinoTransaction)
  try {
    // Support both tequity (actioneeId) and atomic roulette (userId) bets
    const userId = casinoTransaction.actioneeId || casinoTransaction.userId
    const currencyId = casinoTransaction.currencyId
    const gameId = casinoTransaction.gameId

    const [user, currency, game] = await Promise.all([
      userId ? db.User.findByPk(userId, { attributes: ['id', 'userName', 'email'] }) : null,
      currencyId ? db.Currency.findByPk(currencyId, { attributes: ['id', 'code'] }) : null,
      gameId
        ? options.game_type === 'atomic_roulette'
            ? db.Game.findByPk(gameId, { attributes: ['id', 'name'] })
            : db.CasinoGame.findByPk(gameId, { attributes: ['id', 'gameName', 'title'] })
        : null
    ])
    if (!user || !currency) {
      throw new IBankrollPublishError('Missing required transaction data: user or currency')
    }

    // Determine bet amount and payout based on action type
    // Use payload values if provided, else fallback to DB
    const betAmount =
      typeof options.amount === 'number' && !isNaN(options.amount)
        ? options.amount
        : (casinoTransaction.actionType === 'bet' || casinoTransaction.actionType === 'debit')
            ? Math.abs(casinoTransaction.amount || 0)
            : 0
    const payoutAmount =
      typeof options.payout === 'number' && !isNaN(options.payout)
        ? options.payout
        : (casinoTransaction.actionType === 'win' || casinoTransaction.actionType === 'credit')
            ? Math.abs(casinoTransaction.amount || 0)
            : 0

    // Map provider names to standardized enum values
    const providerMap = {
      tequity: 'TequityGames',
      tequity_originals: 'TequityGames',
      vegas: 'VegasSoftware',
      vegas_software: 'VegasSoftware',
      atomic: 'AtomicRoulette',
      atomic_roulette: 'AtomicRoulette'
    }
    const provider = options.provider || (options.game_type && providerMap[options.game_type.toLowerCase()] ? providerMap[options.game_type.toLowerCase()] : options.game_type)

    // Robust gameName extraction
    let gameName = 'Unknown'
    if (game && (game.gameName || game.title || game.name)) {
      gameName = game.gameName || game.title || game.name
    } else if (casinoTransaction.extraData && casinoTransaction.extraData.gameName) {
      gameName = casinoTransaction.extraData.gameName
    } else if (casinoTransaction.providerExtraData && casinoTransaction.providerExtraData.gameName) {
      gameName = casinoTransaction.providerExtraData.gameName
    }

    // Robust gameType extraction
    let gameType = 'casino'
    if (casinoTransaction.extraData && casinoTransaction.extraData.gameType) {
      gameType = casinoTransaction.extraData.gameType
    } else if (casinoTransaction.providerExtraData && casinoTransaction.providerExtraData.gameType) {
      gameType = casinoTransaction.providerExtraData.gameType
    }

    // Merge all extra fields into metadata, except known top-level fields
    let providerResponse = casinoTransaction.providerExtraData || casinoTransaction.extraData || {}
    if (typeof providerResponse !== 'object' || Array.isArray(providerResponse)) {
      providerResponse = {}
    }
    // Known top-level fields
    const knownFields = [
      'amount', 'payout', 'balance_before', 'balance_after', 'status',
      'provider_response', 'round_closed', 'game_round_id', 'metadata',
      'active', 'edge', 'provider_type'
    ]
    // Flatten all extra fields into metadata
    const extraMetadata = { ...options }
    for (const key of knownFields) {
      delete extraMetadata[key]
    }
    const metadata = {
      provider_response: options.provider_response || providerResponse,
      round_closed: typeof options.round_closed !== 'undefined' ? options.round_closed : (casinoTransaction.roundClosed ?? true),
      game_round_id: options.game_round_id,
      ...extraMetadata,
      ...(options.metadata || {})
    }

    // Extra debug logging
    Logger.info('publishCasinoBetFromTransaction built fields', {
      provider,
      gameName,
      gameType,
      metadata
    })

    // Normalize currency code to 3 letters (pad if needed)
    let normalizedCurrency = currency.code.toUpperCase()
    if (normalizedCurrency.length === 2) {
      // Pad 2-letter codes like GC, SC with 'C' to make them 3 letters
      normalizedCurrency = normalizedCurrency + 'C'
    }

    // Vegas-only UUID guard: derive UUID v5 when provider or metadata indicates Vegas and ID is not UUID
    const isVegas = provider === 'VegasSoftware' || metadata?.game_type === 'vegas_software'
    const baseId = casinoTransaction.transactionId || String(casinoTransaction.id || '')
    const resolvedTransactionId = (isVegas && !uuidValidate(baseId))
      ? uuidv5(`${provider}|${casinoTransaction.roundId || ''}|${baseId}`, uuidv5.DNS)
      : baseId

    const publishingCasinoBet = {
      roundId: casinoTransaction.roundId || casinoTransaction.transactionId,
      transactionId: resolvedTransactionId,
      userId: parseInt(user.id, 10),
      amount: betAmount,
      payout: payoutAmount,
      currencyCode: normalizedCurrency,
      timestamp: casinoTransaction.time
        ? Math.floor(casinoTransaction.time / 1000)
        : Math.floor(Date.now() / 1000),
      gameName,
      provider,
      gameType,
      metadata,
      active: options.active ?? true,
      status: options.status ?? 'settled',
      edge: options.edge ?? 0,
      provider_type: options.provider_type ?? 'casino',
      balance_before:
        typeof options.balance_before === 'number' && !isNaN(options.balance_before)
          ? options.balance_before
          : 0,
      balance_after:
        typeof options.balance_after === 'number' && !isNaN(options.balance_after)
          ? options.balance_after
          : 0
    }
    console.log('✌️publishingCasinoBet --->', publishingCasinoBet)
    return await publishCasinoBet(publishingCasinoBet)
  } catch (error) {
    console.log('error in publishCasinoBetFromTransaction:', error)
    Logger.error('Failed to publish casino bet from transaction:', {
      error: error.message,
      transactionId: casinoTransaction.transactionId
    })

    throw new IBankrollPublishError(
      `Failed to publish from transaction: ${error.message}`,
      error
    )
  }
}

export default {
  publishCasinoBet,
  publishCasinoBetFromTransaction
}
