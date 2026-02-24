'use strict'

import db from '../../db/models/index.js'
import Logger from '../../libs/logger.js'

export const logIBankrollTransactionPayload = async ({
  topic,
  key,
  payload
}) => {
  try {
    if (!payload) {
      return
    }

    const normalizedUserId = payload.user_id !== undefined && payload.user_id !== null
      ? String(payload.user_id)
      : null

    let resolvedWhitelisted = null

    if (normalizedUserId) {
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
      transactionId: payload.transaction_id || null,
      messageId: payload.message_id || null,
      userId: normalizedUserId,
      amount: payload.amount,
      currency: payload.currency || null,
      status: payload.status || null,
      type: payload.type || null,
      transactionUnixTimestamp: payload.transaction_unix_timestamp,
      processedAmount: payload.processed_amount ?? null,
      processedCurrency: payload.processed_currency ?? null,
      paymentMethod: payload.payment_method ?? null,
      paymentProvider: payload.payment_provider ?? null,
      metadata: payload.metadata || null,
      whitelisted: resolvedWhitelisted
    }

    await db.IBankrollTransactionLog.create(record)
  } catch (error) {
    Logger.error('Failed to log iBankroll transaction payload', {
      error: error.message
    })
  }
}
