'use strict'

import ajv from '../../../libs/ajv.js'
import { IBankrollValidationError } from '../../../errors/iBankroll.error.js'
import Logger from '../../../libs/logger.js'

// Casino Bet JSON Schema
const casinoBetSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  $id: '/iBankroll/casino-bet',
  title: 'Casino Bet Message',
  description: 'Schema for iBankroll casino bet messages published to Kafka',
  type: 'object',
  required: [
    'bet_id',
    'id',
    'user_id',
    'username',
    'amount',
    'payout',
    'currency',
    'timestamp',
    'game_name',
    'provider',
    'game_type'
  ],
  properties: {
    bet_id: {
      type: 'string',
      description: 'Round ID - reused for all transactions in the same round',
      minLength: 1,
      maxLength: 255
    },
    id: {
      type: 'string',
      description: 'Transaction UUID - globally unique, never reused',
      minLength: 36,
      maxLength: 36,
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    },
    user_id: {
      type: 'integer',
      description: 'Internal user ID',
      minimum: 1
    },
    username: {
      type: 'string',
      description: "User's username",
      minLength: 1,
      maxLength: 255
    },
    amount: {
      type: 'number',
      description: 'Bet amount in the specified currency (0 for free spins)',
      minimum: 0
    },
    payout: {
      type: 'number',
      description: 'Payout amount in the specified currency (0 for losses)',
      minimum: 0
    },
    currency: {
      type: 'string',
      description: 'Currency code (ISO 4217)',
      pattern: '^[A-Z]{3}$'
    },
    timestamp: {
      type: 'integer',
      description: 'Unix timestamp in seconds (not milliseconds)',
      minimum: 0
    },
    game_name: {
      type: 'string',
      description: 'Name of the casino game',
      minLength: 1,
      maxLength: 255
    },
    provider: {
      type: 'string',
      description: 'Game provider name (AtomicRoulette, TequityGames, VegasSoftware, etc.)',
      minLength: 1,
      maxLength: 255
    },
    game_type: {
      type: 'string',
      description: 'Type of casino game',
      minLength: 1,
      maxLength: 100
    },
    session_id: {
      type: 'string',
      description: 'Optional session identifier',
      maxLength: 255
    },
    ip_address: {
      type: 'string',
      description: "User's IP address"
    },
    metadata: {
      type: 'object',
      description: 'Additional metadata for enrichment',
      additionalProperties: true
    }
  },
  additionalProperties: false
}

// Compile schema once at module load
const validateCasinoBet = ajv.compile(casinoBetSchema)

/**
 * Validate casino bet data against iBankroll JSON schema
 * @param {object} casinoBetData - Casino bet data to validate
 * @returns {object} - Validated and sanitized data
 * @throws {IBankrollValidationError} - If validation fails
 */
export const validateCasinoBetMessage = (casinoBetData) => {
  const valid = validateCasinoBet(casinoBetData)

  if (!valid) {
    const errors = validateCasinoBet.errors || []
    console.error('Casino bet validation failed!')
    console.error('Validation errors:', JSON.stringify(errors, null, 2))
    console.error('Data being validated:', JSON.stringify(casinoBetData, null, 2))

    Logger.error('Casino bet validation failed:', {
      errors,
      data: casinoBetData
    })

    throw new IBankrollValidationError(
      'Casino bet message validation failed',
      errors
    )
  }

  Logger.debug('Casino bet validation successful:', {
    bet_id: casinoBetData.bet_id,
    id: casinoBetData.id
  })

  return casinoBetData
}

/**
 * Validate that bet_id is the roundId (can be reused)
 * and id is the transaction UUID (must be unique)
 * @param {string} betId - Round ID
 * @param {string} transactionId - Transaction UUID
 * @throws {IBankrollValidationError} - If validation fails
 */
export const validateIdentifiers = (betId, transactionId) => {
  if (!betId || typeof betId !== 'string') {
    throw new IBankrollValidationError(
      'bet_id must be a non-empty string (roundId)',
      [{ message: 'Invalid bet_id', field: 'bet_id' }]
    )
  }

  // UUID regex - accepts any valid UUID format (v1, v3, v4, v5, etc.)
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

  if (!transactionId || !uuidRegex.test(transactionId)) {
    throw new IBankrollValidationError(
      'id must be a valid UUID (transactionId)',
      [{ message: 'Invalid transaction UUID format', field: 'id' }]
    )
  }
}

/**
 * Validate timestamp is in seconds, not milliseconds
 * @param {number} timestamp - Unix timestamp
 * @throws {IBankrollValidationError} - If validation fails
 */
export const validateTimestamp = (timestamp) => {
  if (typeof timestamp !== 'number' || timestamp <= 0) {
    throw new IBankrollValidationError(
      'timestamp must be a positive number',
      [{ message: 'Invalid timestamp', field: 'timestamp' }]
    )
  }

  // Check if timestamp is in milliseconds (too large)
  const maxSecondsTimestamp = 2147483647 // Year 2038
  if (timestamp > maxSecondsTimestamp) {
    throw new IBankrollValidationError(
      'timestamp must be in seconds, not milliseconds',
      [{ message: 'Timestamp appears to be in milliseconds', field: 'timestamp' }]
    )
  }

  // Check if timestamp is reasonable (not too old)
  const minTimestamp = 1609459200 // 2021-01-01
  if (timestamp < minTimestamp) {
    throw new IBankrollValidationError(
      'timestamp is too old (before 2021)',
      [{ message: 'Invalid timestamp range', field: 'timestamp' }]
    )
  }
}

/**
 * Validate amount and payout values support zero
 * @param {number} amount - Bet amount
 * @param {number} payout - Payout amount
 * @throws {IBankrollValidationError} - If validation fails
 */
export const validateAmounts = (amount, payout) => {
  if (typeof amount !== 'number' || amount < 0) {
    throw new IBankrollValidationError(
      'amount must be a non-negative number (0 for free spins)',
      [{ message: 'Invalid amount', field: 'amount' }]
    )
  }

  if (typeof payout !== 'number' || payout < 0) {
    throw new IBankrollValidationError(
      'payout must be a non-negative number (0 for losses)',
      [{ message: 'Invalid payout', field: 'payout' }]
    )
  }
}

export default {
  validateCasinoBetMessage,
  validateIdentifiers,
  validateTimestamp,
  validateAmounts
}
