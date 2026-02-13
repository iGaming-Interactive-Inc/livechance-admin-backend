'use strict'

import ajv from '../../../libs/ajv.js'
import { IBankrollValidationError } from '../../../errors/iBankroll.error.js'
import Logger from '../../../libs/logger.js'

// Whitelist User JSON Schema
const whitelistUserSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  $id: '/iBankroll/whitelist-user',
  title: 'User Whitelist Message',
  description: 'Schema for iBankroll user whitelist messages published to Kafka',
  type: 'object',
  required: [
    'type',
    'user_id',
    'status',
    'timestamp'
  ],
  properties: {
    type: {
      type: 'string',
      description: 'Message type',
      const: 'whitelist-user'
    },
    user_id: {
      type: 'string',
      description: 'User identifier'
    },
    status: {
      type: 'string',
      description: 'Whitelist status',
      enum: ['listed', 'unlisted']
    },
    timestamp: {
      type: 'integer',
      description: 'Unix timestamp in seconds (not milliseconds)',
      minimum: 0
    }
  },
  additionalProperties: false
}

// Compile schema once at module load
const validateWhitelistUser = ajv.compile(whitelistUserSchema)

/**
 * Validate user whitelist data against iBankroll JSON schema
 * @param {object} whitelistData - User whitelist data to validate
 * @returns {object} - Validated and sanitized data
 * @throws {IBankrollValidationError} - If validation fails
 */
export const validateWhitelistUserMessage = (whitelistData) => {
  const valid = validateWhitelistUser(whitelistData)

  if (!valid) {
    const errors = validateWhitelistUser.errors || []
    Logger.error('User whitelist validation failed:', {
      errors,
      data: whitelistData
    })

    throw new IBankrollValidationError(
      'User whitelist message validation failed',
      errors
    )
  }

  Logger.debug('User whitelist validation successful:', {
    user_id: whitelistData.user_id,
    action: whitelistData.action
  })

  return whitelistData
}

/**
 * Validate action is one of the allowed values
 * @param {string} action - Whitelist action
 * @throws {IBankrollValidationError} - If validation fails
 */
export const validateAction = (action) => {
  const allowedActions = ['add', 'remove', 'update']

  if (!action || !allowedActions.includes(action)) {
    throw new IBankrollValidationError(
      `action must be one of: ${allowedActions.join(', ')}`,
      [{ message: 'Invalid action', field: 'action', allowedValues: allowedActions }]
    )
  }
}

export default {
  validateWhitelistUserMessage,
  validateAction
}
