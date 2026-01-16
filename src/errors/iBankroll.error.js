'use strict'

import { StatusCodes } from 'http-status-codes'
import BaseError from './base.error.js'

/**
 * Error thrown when iBankroll message validation fails
 * @class IBankrollValidationError
 * @extends {BaseError}
 */
export class IBankrollValidationError extends BaseError {
  constructor (description = 'iBankroll message validation failed', validationErrors = []) {
    super({
      name: 'IBankrollValidationError',
      statusCode: StatusCodes.BAD_REQUEST,
      isOperational: true,
      description,
      errorCode: 5001
    })

    this.validationErrors = validationErrors
  }
}

/**
 * Error thrown when iBankroll Kafka publish fails
 * @class IBankrollPublishError
 * @extends {BaseError}
 */
export class IBankrollPublishError extends BaseError {
  constructor (description = 'Failed to publish message to iBankroll Kafka', originalError = null) {
    super({
      name: 'IBankrollPublishError',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      isOperational: true,
      description,
      errorCode: 5002
    })

    this.originalError = originalError
  }
}

export default {
  IBankrollValidationError,
  IBankrollPublishError
}
