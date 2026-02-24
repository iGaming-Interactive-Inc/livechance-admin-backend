'use strict'

import { logIBankrollCasinoPayload } from './logIBankrollCasinoPayload.service.js'
import { logIBankrollTransactionPayload } from './logIBankrollTransactionPayload.service.js'

export const logIBankrollKafkaPayload = async ({
  topic,
  key,
  payload,
  whitelisted
}) => {
  if (key === 'casino') {
    return logIBankrollCasinoPayload({ topic, key, payload, whitelisted })
  }

  if (key === 'transaction') {
    return logIBankrollTransactionPayload({ topic, key, payload })
  }
}
