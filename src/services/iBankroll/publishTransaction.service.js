'use strict'

import Logger from '../../libs/logger.js'
import { IBankrollPublishError } from '../../errors/iBankroll.error.js'
import kafkaProducer from '../../libs/kafkaProducer.js'
import { validateTransactionMessage } from './validators/transactionValidator.js'
import config from '../../configs/app.config.js'
import { logIBankrollTransactionPayload } from './logIBankrollTransactionPayload.service.js'

export async function publishTransaction (payload) {
  try {
    validateTransactionMessage(payload)

    const topic = config.get('iBankroll.kafka.topic')
    const key = 'transaction'

    // Always log to DB first, regardless of Kafka publish outcome
    logIBankrollTransactionPayload({
      topic,
      key,
      payload
    })

    // Publish to Kafka (DB log is already saved above)
    try {
      await kafkaProducer.publish(topic, key, payload)
      Logger.info('iBankroll transaction published', { topic, key, payload })
    } catch (kafkaError) {
      Logger.error('Failed to publish iBankroll transaction to Kafka (DB log was already saved)', { error: kafkaError, payload })
      throw new IBankrollPublishError(kafkaError.message)
    }

    return { published: true }
  } catch (error) {
    if (error instanceof IBankrollPublishError) {
      throw error
    }
    Logger.error('Error publishing iBankroll transaction', { error, payload })
    throw new IBankrollPublishError(error.message)
  }
}
