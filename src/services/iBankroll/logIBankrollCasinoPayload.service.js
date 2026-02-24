'use strict'

import db from '../../db/models/index.js'
import Logger from '../../libs/logger.js'

export const logIBankrollCasinoPayload = async ({
  topic,
  key,
  payload,
  whitelisted
}) => {
  try {
    if (!payload) {
      return
    }

    const normalizedUserId = payload.user_id !== undefined && payload.user_id !== null
      ? String(payload.user_id)
      : null

    let resolvedWhitelisted = typeof whitelisted === 'boolean' ? whitelisted : null

    if (resolvedWhitelisted === null && normalizedUserId) {
      const parsedUserId = Number(normalizedUserId)
      if (Number.isSafeInteger(parsedUserId)) {
        const user = await db.User.findByPk(parsedUserId, { attributes: ['id', 'whitelisted'] })
        resolvedWhitelisted = typeof user?.whitelisted === 'boolean' ? user.whitelisted : null
      }
    }

    const record = {
      kafkaTopic: topic || null,
      kafkaKey: key || null,
      payload,
      betId: payload.bet_id || null,
      ibankrollId: payload.id || null,
      userId: normalizedUserId,
      username: payload.username || null,
      amount: payload.amount,
      payout: payload.payout,
      currency: payload.currency || null,
      betPlacedUnixTimestamp: payload.bet_placed_unix_timestamp,
      gameName: payload.game_name || null,
      provider: payload.provider || null,
      type: payload.type || null,
      active: typeof payload.active === 'boolean' ? payload.active : null,
      status: payload.status || null,
      edge: payload.edge,
      providerType: payload.provider_type || null,
      balanceBefore: payload.balance_before,
      balanceAfter: payload.balance_after,
      metadata: payload.metadata || null,
      whitelisted: resolvedWhitelisted
    }

    await db.IBankrollCasinoLog.create(record)
  } catch (error) {
    Logger.error('Failed to log iBankroll casino payload', {
      error: error.message
    })
  }
}
