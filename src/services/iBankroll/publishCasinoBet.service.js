'use strict'

import kafkaProducer from '../../libs/kafkaProducer.js'
import { validateCasinoBetMessage, validateIdentifiers, validateTimestamp, validateAmounts } from './validators/casinoBetValidator.js'
import { IBankrollPublishError } from '../../errors/iBankroll.error.js'
import db from '../../db/models/index.js'
import Logger from '../../libs/logger.js'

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
  metadata = {}
}) => {
  try {
    // Validate identifiers
    validateIdentifiers(roundId, transactionId)

    // Validate timestamp
    validateTimestamp(timestamp)

    // Validate amounts
    validateAmounts(amount, payout)

    // Fetch user data
    const user = await db.User.findByPk(userId, {
      attributes: ['id', 'userName', 'email']
    })

    if (!user) {
      throw new IBankrollPublishError(`User not found: ${userId}`)
    }

    // Build casino bet message
    const casinoBetMessage = {
      bet_id: roundId,
      id: transactionId,
      user_id: userId,
      username: user.userName || user.email || `user_${userId}`,
      amount,
      payout,
      currency: currencyCode,
      timestamp,
      game_name: gameName,
      provider,
      game_type: gameType,
      metadata: {
        ...metadata,
        round_closed: metadata.round_closed ?? true,
        is_free_spin: amount === 0,
        provider_response: metadata.provider_response || null
      }
    }

    // Validate against JSON schema
    const validatedMessage = validateCasinoBetMessage(casinoBetMessage)

    Logger.info('Publishing casino bet to iBankroll:', {
      bet_id: roundId,
      id: transactionId,
      user_id: userId,
      amount,
      payout,
      provider
    })

    // Publish to Kafka
    const result = await kafkaProducer.publishCasinoBet(validatedMessage)

    Logger.info('Casino bet published successfully:', {
      bet_id: roundId,
      id: transactionId,
      kafka_result: result
    })

    return {
      success: true,
      message: 'Casino bet published to iBankroll',
      bet_id: roundId,
      id: transactionId,
      kafka_result: result
    }
  } catch (error) {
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
  try {
    // Fetch related data
    const [user, currency, game] = await Promise.all([
      casinoTransaction.actioneeId
        ? db.User.findByPk(casinoTransaction.actioneeId, { attributes: ['id', 'userName', 'email'] })
        : null,
      casinoTransaction.currencyId
        ? db.Currency.findByPk(casinoTransaction.currencyId, { attributes: ['id', 'code'] })
        : null,
      casinoTransaction.gameId
        ? db.CasinoGame.findByPk(casinoTransaction.gameId, { attributes: ['id', 'name', 'type'] })
        : null
    ])

    if (!user || !currency) {
      throw new IBankrollPublishError('Missing required transaction data: user or currency')
    }

    // Determine bet amount and payout based on action type
    let betAmount = 0
    let payoutAmount = 0

    if (casinoTransaction.actionType === 'bet' || casinoTransaction.actionType === 'debit') {
      betAmount = Math.abs(casinoTransaction.amount || 0)
    } else if (casinoTransaction.actionType === 'win' || casinoTransaction.actionType === 'credit') {
      payoutAmount = Math.abs(casinoTransaction.amount || 0)
    }

    // Extract provider from extra data or transaction type
    const provider = casinoTransaction.extraData?.provider ||
                     casinoTransaction.transactionType ||
                     'Unknown'

    const gameName = game?.name || casinoTransaction.extraData?.gameName || 'Unknown'
    const gameType = game?.type || casinoTransaction.extraData?.gameType || 'casino'

    // Build metadata
    const metadata = {
      provider_response: casinoTransaction.providerExtraData || casinoTransaction.extraData,
      round_closed: casinoTransaction.roundClosed ?? true,
      ...(options.metadata || {})
    }

    return await publishCasinoBet({
      roundId: casinoTransaction.roundId || casinoTransaction.transactionId,
      transactionId: casinoTransaction.transactionId,
      userId: user.id,
      amount: betAmount,
      payout: payoutAmount,
      currencyCode: currency.code,
      timestamp: casinoTransaction.time
        ? Math.floor(casinoTransaction.time / 1000)
        : Math.floor(Date.now() / 1000),
      gameName,
      provider,
      gameType,
      metadata
    })
  } catch (error) {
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
