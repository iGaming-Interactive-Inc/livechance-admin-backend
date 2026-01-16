'use strict'

import { Kafka, logLevel } from 'kafkajs'
import config from '../configs/app.config.js'
import Logger from './logger.js'

class KafkaProducer {
  constructor () {
    this.kafka = null
    this.producer = null
    this.connected = false
    this.connecting = false
  }

  /**
   * Initialize Kafka producer with SASL_SSL authentication
   * @returns {Promise<void>}
   */
  async initialize () {
    if (this.connected) {
      return
    }

    if (this.connecting) {
      // Wait for ongoing connection attempt
      await this.waitForConnection()
      return
    }

    this.connecting = true

    try {
      const iBankrollConfig = config.get('iBankroll')

      if (!iBankrollConfig.enabled) {
        Logger.info('iBankroll Kafka integration is disabled')
        this.connecting = false
        return
      }

      const brokers = iBankrollConfig.brokers.split(',').map(broker => broker.trim())

      if (!brokers.length || !brokers[0]) {
        throw new Error('KAFKA_BROKERS not configured')
      }

      Logger.info(`Initializing Kafka producer with brokers: ${brokers.join(', ')}`)

      this.kafka = new Kafka({
        clientId: iBankrollConfig.clientName,
        brokers,
        ssl: true,
        sasl: {
          mechanism: 'plain',
          username: iBankrollConfig.username,
          password: iBankrollConfig.password
        },
        logLevel: logLevel.ERROR,
        retry: {
          initialRetryTime: 300,
          retries: 8,
          maxRetryTime: 30000,
          multiplier: 2
        },
        connectionTimeout: 10000,
        requestTimeout: 30000
      })

      this.producer = this.kafka.producer({
        allowAutoTopicCreation: false,
        transactionTimeout: 30000,
        maxInFlightRequests: 5,
        idempotent: false,
        retry: {
          retries: 5
        }
      })

      await this.producer.connect()
      this.connected = true
      this.connecting = false

      Logger.info(`Kafka producer connected successfully to ${iBankrollConfig.environment} environment`)

      // Handle disconnect events
      this.producer.on('producer.disconnect', () => {
        Logger.warn('Kafka producer disconnected')
        this.connected = false
      })
    } catch (error) {
      this.connecting = false
      this.connected = false
      Logger.error('Failed to initialize Kafka producer:', error)
      throw error
    }
  }

  /**
   * Wait for ongoing connection attempt to complete
   * @returns {Promise<void>}
   */
  async waitForConnection () {
    const maxWaitTime = 30000 // 30 seconds
    const checkInterval = 100 // 100ms
    let elapsed = 0

    while (this.connecting && elapsed < maxWaitTime) {
      await new Promise(resolve => setTimeout(resolve, checkInterval))
      elapsed += checkInterval
    }

    if (!this.connected && !this.connecting) {
      throw new Error('Kafka connection failed')
    }
  }

  /**
   * Publish a message to Kafka topic
   * @param {string} topic - Kafka topic name
   * @param {string} key - Message key for partitioning ('casino' or 'whitelist-user')
   * @param {object} value - Message payload (will be JSON stringified)
   * @param {object} headers - Optional message headers
   * @returns {Promise<object>} - Kafka send result
   */
  async publish (topic, key, value, headers = {}) {
    if (!config.get('iBankroll').enabled) {
      Logger.debug('iBankroll disabled, skipping Kafka publish')
      return { skipped: true }
    }

    if (!this.connected) {
      await this.initialize()
    }

    try {
      const message = {
        key,
        value: JSON.stringify(value),
        headers: {
          ...headers,
          timestamp: Date.now().toString()
        }
      }

      Logger.info(`Publishing message to topic: ${topic}, key: ${key}`)
      Logger.debug('Message payload:', JSON.stringify(value, null, 2))

      const result = await this.producer.send({
        topic,
        messages: [message]
      })

      Logger.info(`Message published successfully to ${topic}:`, result)

      return result
    } catch (error) {
      Logger.error(`Failed to publish message to ${topic}:`, error)
      throw error
    }
  }

  /**
   * Publish a casino bet message
   * @param {object} casinoBetData - Casino bet data validated against schema
   * @returns {Promise<object>}
   */
  async publishCasinoBet (casinoBetData) {
    return this.publish('casino', 'casino', casinoBetData)
  }

  /**
   * Publish a user whitelist message
   * @param {object} whitelistData - User whitelist data validated against schema
   * @returns {Promise<object>}
   */
  async publishUserWhitelist (whitelistData) {
    return this.publish('whitelist-user', 'whitelist-user', whitelistData)
  }

  /**
   * Disconnect Kafka producer
   * @returns {Promise<void>}
   */
  async disconnect () {
    if (this.producer && this.connected) {
      try {
        await this.producer.disconnect()
        this.connected = false
        Logger.info('Kafka producer disconnected')
      } catch (error) {
        Logger.error('Error disconnecting Kafka producer:', error)
        throw error
      }
    }
  }

  /**
   * Check if producer is connected
   * @returns {boolean}
   */
  isConnected () {
    return this.connected
  }
}

// Singleton instance
const kafkaProducer = new KafkaProducer()

// Graceful shutdown handlers
process.on('SIGINT', async () => {
  await kafkaProducer.disconnect()
})

process.on('SIGTERM', async () => {
  await kafkaProducer.disconnect()
})

export default kafkaProducer
