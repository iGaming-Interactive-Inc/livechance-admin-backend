'use strict'

import { sendResponse } from '../../helpers/response.helpers.js'
import { publishCasinoBet, publishCasinoBetFromTransaction } from '../../services/iBankroll/publishCasinoBet.service.js'
import { aggregateCasinoBets } from '../../services/iBankroll/aggregateCasinoBets.service.js'
import { publishUserWhitelist } from '../../services/iBankroll/publishUserWhitelist.service.js'
import kafkaProducer from '../../libs/kafkaProducer.js'
import config from '../../configs/app.config.js'
import Logger from '../../libs/logger.js'

/**
 * iBankroll Controller for handling Kafka integration requests
 * @export
 * @class IBankrollController
 */
export default class IBankrollController {
  /**
   * POST /api/v1/ibankroll/casino-bet
   * Publish a casino bet to iBankroll Kafka
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware
   */
  static async publishCasinoBet (req, res, next) {
    try {
      Logger.info('Received casino bet publish request:', req.body)

      // Map request body (snake_case) to service parameters (camelCase)
      const result = await publishCasinoBet({
        roundId: req.body.bet_id,
        transactionId: req.body.id,
        userId: req.body.user_id,
        amount: req.body.amount,
        payout: req.body.payout,
        currencyCode: req.body.currency,
        timestamp: req.body.timestamp,
        gameName: req.body.game_name,
        provider: req.body.provider,
        gameType: req.body.game_type,
        metadata: req.body.metadata || {}
      })

      sendResponse({ req, res, next }, {
        result,
        successful: true,
        serviceErrors: []
      })
    } catch (error) {
      Logger.error('Error publishing casino bet:', error)
      next(error)
    }
  }

  /**
   * POST /api/v1/ibankroll/casino-bet/transaction/:transactionId
   * Publish a casino bet from transaction ID
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware
   */
  static async publishCasinoBetFromTransaction (req, res, next) {
    console.log('publishCasinoBetFromTransaction called with params:', req.payload, req.params, req.body)
    try {
      const { transactionId } = req.params
      Logger.info(`Publishing casino bet from transactionId: ${transactionId}`)

      let transaction = null
      if(req.body.provider_response.game === 'atomic_roulette') {
        transaction = await req.context.dbModels.AtomicRouletteBet.findOne({
          useMaster: true,
          where: { transactionId }})
      } else {
        transaction = await req.context.dbModels.CasinoTransaction.findOne({
          useMaster: true,
          where: { transactionId }
        })
      }
      
      if (!transaction) {
console.log('✌️transaction --->', transaction);
        return sendResponse({ req, res, next }, {
          result: null,
          successful: false,
          serviceErrors: [{ message: 'Transaction not found' }]
        })
      }
      
      console.log('========>transaction:', transaction)
      const result = await publishCasinoBetFromTransaction(transaction, req.body)

      sendResponse({ req, res, next }, {
        result,
        successful: true,
        serviceErrors: []
      })
    } catch (error) {
      Logger.error('Error publishing casino bet from transaction:', error)
      next(error)
    }
  }

  /**
   * POST /api/v1/ibankroll/casino-bet/aggregate/:roundId
   * Aggregate and publish casino bets for a round
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware
   */
  static async aggregateCasinoBets (req, res, next) {
    try {
      const { roundId } = req.params
      Logger.info(`Aggregating casino bets for roundId: ${roundId}`)

      const result = await aggregateCasinoBets(roundId, req.body)

      sendResponse({ req, res, next }, {
        result,
        successful: true,
        serviceErrors: []
      })
    } catch (error) {
      Logger.error('Error aggregating casino bets:', error)
      next(error)
    }
  }

  /**
   * POST /api/v1/ibankroll/whitelist-user
   * Publish user whitelist update
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware
   */
  static async publishUserWhitelist (req, res, next) {
    try {
      Logger.info('Received user whitelist publish request:', req.body)

      // Map request body (snake_case) to service parameters (camelCase)
      const result = await publishUserWhitelist({
        userId: req.body.user_id,
        username: req.body.username,
        action: req.body.action,
        timestamp: req.body.timestamp,
        metadata: {
          email: req.body.email,
          kyc_status: req.body.kyc_status,
          country_code: req.body.country_code,
          registration_date: req.body.registration_date
        }
      })

      sendResponse({ req, res, next }, {
        result,
        successful: true,
        serviceErrors: []
      })
    } catch (error) {
      Logger.error('Error publishing user whitelist:', error)
      next(error)
    }
  }

  /**
   * GET /api/v1/ibankroll/health
   * Check iBankroll Kafka connection health
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware
   */
  static async health (req, res, next) {
    try {
      const isConnected = kafkaProducer.isConnected()

      sendResponse({ req, res, next }, {
        result: {
          kafka_connected: isConnected,
          kafka_enabled: config.get('iBankroll.enabled'),
          environment: config.get('iBankroll.environment'),
          timestamp: Math.floor(Date.now() / 1000)
        },
        successful: true,
        serviceErrors: []
      })
    } catch (error) {
      Logger.error('Error checking iBankroll health:', error)
      next(error)
    }
  }

  /**
   * POST /api/v1/ibankroll/test
   * Test Kafka connection and publish a test message
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware
   */
  static async test (req, res, next) {
    try {
      Logger.info('Testing iBankroll Kafka connection')

      // Test connection
      await kafkaProducer.initialize()

      const testMessage = {
        bet_id: 'test-round-123',
        id: '00000000-0000-4000-0000-000000000001',
        user_id: 1,
        username: 'test_user',
        amount: 10,
        payout: 20,
        currency: 'USD',
        timestamp: Math.floor(Date.now() / 1000),
        game_name: 'Test Game',
        provider: 'TestProvider',
        game_type: 'test',
        metadata: {
          test: true
        }
      }

      // Attempt to publish test message (if enabled)
      let publishResult = null
      if (config.get('iBankroll.enabled')) {
        publishResult = await kafkaProducer.publishCasinoBet(testMessage)
      }

      sendResponse({ req, res, next }, {
        result: {
          connection_test: 'success',
          kafka_connected: kafkaProducer.isConnected(),
          publish_result: publishResult,
          test_message: testMessage
        },
        successful: true,
        serviceErrors: []
      })
    } catch (error) {
      Logger.error('Error testing iBankroll:', error)

      sendResponse({ req, res, next }, {
        result: {
          connection_test: 'failed',
          error: error.message,
          kafka_connected: kafkaProducer.isConnected()
        },
        successful: false,
        serviceErrors: [{ message: error.message }]
      })
    }
  }
}
