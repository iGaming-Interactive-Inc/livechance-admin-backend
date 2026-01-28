'use strict'

import ajv from '../../../libs/ajv.js'
import { IBankrollValidationError } from '../../../errors/iBankroll.error.js'

// Define schema inline to avoid JSON import attributes and keep consistency
const transactionSchema = {
  $id: '/iBankroll/transaction',
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'iBankroll Transaction',
  type: 'object',
  additionalProperties: false,
  required: [
    'transaction_id',
    'message_id',
    'client_name',
    'user_id',
    'type',
    'status',
    'amount',
    'currency',
    'transaction_unix_timestamp'
  ],
  properties: {
    transaction_id: { type: 'string', minLength: 1 },
    message_id: { type: 'string', minLength: 1 },
    client_name: { type: 'string', minLength: 1 },
    user_id: { type: 'string', minLength: 1 },
    type: { type: 'string', enum: ['deposit', 'withdrawal'] },
    status: { type: 'string', enum: ['CREATED', 'PENDING', 'PROCESSING', 'PROCESSED', 'REFUNDED', 'CANCELLED', 'EXPIRED'] },
    amount: { type: 'number' },
    currency: { type: 'string', pattern: '^[A-Z]{3}$' },
    processed_amount: { type: ['number', 'null'] },
    processed_currency: { type: ['string', 'null'], pattern: '^[A-Z]{3}$' },
    payment_method: { type: ['string', 'null'] },
    payment_provider: { type: ['string', 'null'] },
    transaction_unix_timestamp: { type: 'integer', minimum: 1 },
    metadata: { type: 'object' }
  }
}

const validateSchema = ajv.compile(transactionSchema)

export function validateTimestampSeconds (value) {
  if (typeof value !== 'number' && typeof value !== 'bigint' && typeof value !== 'string') {
    throw new IBankrollValidationError('transaction_unix_timestamp must be a numeric value')
  }
  const num = Number(value)
  if (!Number.isFinite(num) || num <= 0) {
    throw new IBankrollValidationError('transaction_unix_timestamp must be a positive integer in seconds')
  }
  // Reject millisecond values (e.g., > 10^10)
  if (num > 9999999999) {
    throw new IBankrollValidationError('transaction_unix_timestamp must be in seconds, not milliseconds')
  }
}

export function validateTransactionMessage (payload) {
  const isValid = validateSchema(payload)
  if (!isValid) {
    const message = ajv.errorsText(validateSchema.errors, { separator: '\n' })
    throw new IBankrollValidationError(message)
  }
  validateTimestampSeconds(payload.transaction_unix_timestamp)
  return true
}
