'use strict'

import { publishCasinoBet } from './publishCasinoBet.service.js'
import { validateIdentifiers } from './validators/casinoBetValidator.js'
import { IBankrollPublishError } from '../../errors/iBankroll.error.js'
import db from '../../db/models/index.js'
import { Op } from 'sequelize'
import Logger from '../../libs/logger.js'

/**
 * Aggregate multiple casino transactions for the same round (free spins, cascades)
 * and publish as a single iBankroll message
 * @param {string} roundId - Round ID to aggregate
 * @param {object} options - Aggregation options
 * @param {boolean} options.forcePublish - Force publish even if round not closed
 * @returns {Promise<object>} - Kafka publish result
 */
export const aggregateCasinoBets = async (roundId, options = {}) => {
  try {
    validateIdentifiers(roundId, '00000000-0000-4000-0000-000000000000') // Validate roundId format

    Logger.info(`Aggregating casino bets for roundId: ${roundId}`)

    // Fetch all transactions for this round
    const transactions = await db.CasinoTransaction.findAll({
      where: {
        roundId,
        roundClosed: options.forcePublish ? { [Op.or]: [true, false, null] } : true
      },
      include: [
        {
          model: db.User,
          as: 'user',
          attributes: ['id', 'userName', 'email']
        },
        {
          model: db.Currency,
          as: 'currency',
          attributes: ['id', 'code']
        },
        {
          model: db.CasinoGame,
          as: 'casinoGame',
          attributes: ['id', 'name', 'type']
        }
      ],
      order: [['createdAt', 'ASC']]
    })

    if (!transactions || transactions.length === 0) {
      throw new IBankrollPublishError(`No transactions found for roundId: ${roundId}`)
    }

    Logger.info(`Found ${transactions.length} transactions for roundId: ${roundId}`)

    // Check if round is closed
    const roundClosed = transactions.every(tx => tx.roundClosed === true)

    if (!roundClosed && !options.forcePublish) {
      Logger.warn(`Round ${roundId} not closed yet, skipping aggregation`)
      return {
        success: false,
        message: 'Round not closed',
        roundId,
        transactionCount: transactions.length
      }
    }

    // Calculate aggregated amounts
    let totalBetAmount = 0
    let totalPayoutAmount = 0
    const transactionIds = []
    const providerResponses = []

    for (const tx of transactions) {
      transactionIds.push(tx.transactionId)

      if (tx.actionType === 'bet' || tx.actionType === 'debit') {
        totalBetAmount += Math.abs(tx.amount || 0)
      } else if (tx.actionType === 'win' || tx.actionType === 'credit') {
        totalPayoutAmount += Math.abs(tx.amount || 0)
      }

      if (tx.providerExtraData || tx.extraData) {
        providerResponses.push(tx.providerExtraData || tx.extraData)
      }
    }

    // Use first transaction for reference data
    const firstTx = transactions[0]
    const user = firstTx.user
    const currency = firstTx.currency
    const game = firstTx.casinoGame

    if (!user || !currency) {
      throw new IBankrollPublishError('Missing required data: user or currency')
    }

    const provider = firstTx.extraData?.provider ||
                     firstTx.transactionType ||
                     'Unknown'

    const gameName = game?.name || firstTx.extraData?.gameName || 'Unknown'
    const gameType = game?.type || firstTx.extraData?.gameType || 'casino'

    // Build aggregated metadata
    const metadata = {
      transaction_ids: transactionIds,
      provider_response: providerResponses.length > 0 ? providerResponses : null,
      round_closed: roundClosed,
      is_free_spin: totalBetAmount === 0,
      transaction_count: transactions.length,
      win_breakdown: {
        total_bet: totalBetAmount,
        total_payout: totalPayoutAmount,
        net_win: totalPayoutAmount - totalBetAmount
      }
    }

    // Check for free spins metadata
    const lastTx = transactions[transactions.length - 1]
    if (lastTx.extraData?.free_spins_remaining !== undefined) {
      metadata.free_spins_remaining = lastTx.extraData.free_spins_remaining
    }

    // Use the last transaction's timestamp
    const timestamp = lastTx.time
      ? Math.floor(lastTx.time / 1000)
      : Math.floor(Date.now() / 1000)

    // Create a unique aggregated transaction ID
    const aggregatedTransactionId = `${roundId}-aggregated`

    Logger.info(`Publishing aggregated casino bet for roundId: ${roundId}`, {
      totalBetAmount,
      totalPayoutAmount,
      transactionCount: transactions.length,
      transactionIds
    })

    // Publish aggregated bet
    return await publishCasinoBet({
      roundId,
      transactionId: aggregatedTransactionId,
      userId: user.id,
      amount: totalBetAmount,
      payout: totalPayoutAmount,
      currencyCode: currency.code,
      timestamp,
      gameName,
      provider,
      gameType,
      metadata
    })
  } catch (error) {
    Logger.error('Failed to aggregate casino bets:', {
      error: error.message,
      stack: error.stack,
      roundId
    })

    throw new IBankrollPublishError(
      `Failed to aggregate casino bets: ${error.message}`,
      error
    )
  }
}

/**
 * Check if a round has multiple transactions and should be aggregated
 * @param {string} roundId - Round ID to check
 * @returns {Promise<boolean>} - True if should aggregate
 */
export const shouldAggregate = async (roundId) => {
  try {
    const count = await db.CasinoTransaction.count({
      where: { roundId }
    })

    return count > 1
  } catch (error) {
    Logger.error('Failed to check if should aggregate:', {
      error: error.message,
      roundId
    })
    return false
  }
}

/**
 * Publish casino bet with auto-aggregation for multi-transaction rounds
 * @param {object} casinoTransaction - Casino transaction model instance
 * @returns {Promise<object>} - Kafka publish result
 */
export const publishWithAggregation = async (casinoTransaction) => {
  try {
    const { roundId, roundClosed } = casinoTransaction

    // Only aggregate if round is closed
    if (!roundClosed) {
      Logger.debug(`Round ${roundId} not closed, skipping publish`)
      return {
        success: false,
        message: 'Round not closed',
        roundId
      }
    }

    // Check if should aggregate
    const shouldAgg = await shouldAggregate(roundId)

    if (shouldAgg) {
      Logger.info(`Multiple transactions found for round ${roundId}, aggregating`)
      return await aggregateCasinoBets(roundId, { forcePublish: false })
    } else {
      Logger.info(`Single transaction for round ${roundId}, publishing directly`)
      const { publishCasinoBetFromTransaction } = await import('./publishCasinoBet.service.js')
      return await publishCasinoBetFromTransaction(casinoTransaction)
    }
  } catch (error) {
    Logger.error('Failed to publish with aggregation:', {
      error: error.message,
      transactionId: casinoTransaction.transactionId,
      roundId: casinoTransaction.roundId
    })

    throw new IBankrollPublishError(
      `Failed to publish with aggregation: ${error.message}`,
      error
    )
  }
}

export default {
  aggregateCasinoBets,
  shouldAggregate,
  publishWithAggregation
}
