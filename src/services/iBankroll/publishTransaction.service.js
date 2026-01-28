'use strict'

import Logger from '../../libs/logger.js'
import { IBankrollPublishError } from '../../errors/iBankroll.error.js'
import kafkaProducer from '../../libs/kafkaProducer.js'
import { validateTransactionMessage } from './validators/transactionValidator.js'
import config from '../../configs/app.config.js'

export async function publishTransaction (payload) {
  try {
    validateTransactionMessage(payload)

    const topic = config.get('iBankroll.kafka.topic')
    const key = 'transaction'

    await kafkaProducer.publish(topic, key, payload)

    Logger.info('iBankroll transaction published', { topic, key, payload })

    return { published: true }
  } catch (error) {
    Logger.error('Error publishing iBankroll transaction', { error, payload })
    throw new IBankrollPublishError(error.message)
  }
}
