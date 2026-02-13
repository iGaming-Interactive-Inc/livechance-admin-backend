'use strict'

import kafkaProducer from '../../libs/kafkaProducer.js'
import { validateWhitelistUserMessage, validateAction } from './validators/whitelistUserValidator.js'
import { IBankrollPublishError } from '../../errors/iBankroll.error.js'
import Logger from '../../libs/logger.js'
import config from '../../configs/app.config.js'

/**
 * Publish user whitelist update to iBankroll Kafka
 * @param {object} params - User whitelist parameters
 * @param {number} params.userId - User ID
 * @param {string} params.username - Username
 * @param {string} params.action - Action (add, remove, update)
 * @param {number} params.timestamp - Unix timestamp in seconds
 * @param {object} params.metadata - Additional metadata
 * @returns {Promise<object>} - Kafka publish result
 */
export const publishUserWhitelist = async ({
  userId,
  username,
  action,
  whitelisted,
  timestamp,
  metadata = {}
}) => {
  try {
    // Validate action
    validateAction(action)

    if (!userId || typeof userId !== 'number') {
      throw new IBankrollPublishError('userId must be a number')
    }

    if (!timestamp || typeof timestamp !== 'number') {
      throw new IBankrollPublishError('timestamp must be a number')
    }

    if (typeof whitelisted !== 'boolean') {
      throw new IBankrollPublishError('whitelisted must be a boolean')
    }

    // Build whitelist message
    const status = whitelisted ? 'listed' : 'unlisted'
    const whitelistMessage = {
      type: 'whitelist-user',
      user_id: String(userId),
      status,
      timestamp
    }

    // Validate against JSON schema
    const validatedMessage = validateWhitelistUserMessage(whitelistMessage)

    Logger.info('Publishing user whitelist to iBankroll:', {
      user_id: userId,
      status
    })

    // Publish to Kafka
    const topic = config.get('iBankroll.kafka.topic')
    const key = 'whitelist-user'
    const result = await kafkaProducer.publish(topic, key, validatedMessage)

    Logger.info('User whitelist published successfully:', {
      user_id: userId,
      action,
      kafka_result: result
    })

    return {
      success: true,
      message: 'User whitelist published to iBankroll',
      user_id: userId,
      status,
      kafka_result: result
    }
  } catch (error) {
    Logger.error('Failed to publish user whitelist to iBankroll:', {
      error: error.message,
      stack: error.stack,
      userId,
      action
    })

    throw new IBankrollPublishError(
      `Failed to publish user whitelist: ${error.message}`,
      error
    )
  }
}

/**
 * Publish user whitelist from user model instance
 * @param {object} user - User model instance
 * @param {string} action - Action (add, remove, update)
 * @returns {Promise<object>} - Kafka publish result
 */
export const publishUserWhitelistFromUser = async (user, action) => {
  try {
    if (!user) {
      throw new IBankrollPublishError('User instance is required')
    }

    const parsedUserId = typeof user.id === 'number' ? user.id : Number(user.id)

    if (!Number.isSafeInteger(parsedUserId) || parsedUserId <= 0) {
      throw new IBankrollPublishError('userId must be a positive safe integer')
    }

    const metadata = {}

    // Add optional fields if available
    if (user.email) {
      metadata.email = user.email
    }

    if (user.kycStatus) {
      metadata.kyc_status = user.kycStatus
    }

    if (user.countryCode) {
      metadata.country_code = user.countryCode
    }

    if (user.createdAt) {
      metadata.registration_date = Math.floor(new Date(user.createdAt).getTime() / 1000)
    }

    return await publishUserWhitelist({
      userId: parsedUserId,
      username: user.userName || user.email || `user_${user.id}`,
      action,
      whitelisted: typeof user.whitelisted === 'boolean' ? user.whitelisted : true,
      timestamp: Math.floor(Date.now() / 1000),
      metadata
    })
  } catch (error) {
    Logger.error('Failed to publish user whitelist from user:', {
      error: error.message,
      userId: user?.id
    })

    throw new IBankrollPublishError(
      `Failed to publish from user: ${error.message}`,
      error
    )
  }
}

/**
 * Batch publish user whitelists
 * @param {Array<object>} users - Array of user objects with action
 * @returns {Promise<Array<object>>} - Array of publish results
 */
export const batchPublishUserWhitelist = async (users) => {
  try {
    Logger.info(`Batch publishing ${users.length} user whitelists`)

    const results = []

    for (const userWithAction of users) {
      try {
        const result = await publishUserWhitelist({
          userId: userWithAction.userId,
          username: userWithAction.username,
          action: userWithAction.action,
          whitelisted: userWithAction.whitelisted,
          timestamp: userWithAction.timestamp || Math.floor(Date.now() / 1000),
          metadata: userWithAction.metadata || {}
        })

        results.push(result)
      } catch (error) {
        Logger.error('Failed to publish user in batch:', {
          error: error.message,
          userId: userWithAction.userId
        })

        results.push({
          success: false,
          error: error.message,
          user_id: userWithAction.userId
        })
      }
    }

    const successCount = results.filter(r => r.success).length
    const failureCount = results.length - successCount

    Logger.info(`Batch publish completed: ${successCount} success, ${failureCount} failures`)

    return {
      success: failureCount === 0,
      total: results.length,
      successCount,
      failureCount,
      results
    }
  } catch (error) {
    Logger.error('Failed to batch publish user whitelists:', {
      error: error.message,
      count: users.length
    })

    throw new IBankrollPublishError(
      `Failed to batch publish user whitelists: ${error.message}`,
      error
    )
  }
}

export default {
  publishUserWhitelist,
  publishUserWhitelistFromUser,
  batchPublishUserWhitelist
}
