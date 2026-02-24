'use strict'

import { sendResponse } from '../../helpers/response.helpers.js'
import { publishCasinoBet, publishCasinoBetFromTransaction } from '../../services/iBankroll/publishCasinoBet.service.js'
import { aggregateCasinoBets } from '../../services/iBankroll/aggregateCasinoBets.service.js'
import { publishUserWhitelist } from '../../services/iBankroll/publishUserWhitelist.service.js'
import { IBankrollValidationError } from '../../errors/iBankroll.error.js'
import { publishTransaction } from '../../services/iBankroll/publishTransaction.service.js'
import GetIBankrollKafkaLogsService from '../../services/iBankroll/getIBankrollKafkaLogs.service.js'
import DownloadIBankrollKafkaLogsService from '../../services/iBankroll/downloadIBankrollKafkaLogs.service.js'
import GetIBankrollTransactionLogsService from '../../services/iBankroll/getIBankrollTransactionLogs.service.js'
import DownloadIBankrollTransactionLogsService from '../../services/iBankroll/downloadIBankrollTransactionLogs.service.js'
import kafkaProducer from '../../libs/kafkaProducer.js'
import config from '../../configs/app.config.js'
import Logger from '../../libs/logger.js'
import { convertToCsv } from '../../helpers/csv.helpers.js'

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
      if (req.body.provider_response && req.body.provider_response.game === 'atomic_roulette') {
        // Atomic roulette continues to use provider transactionId
        transaction = await req.context.dbModels.AtomicRouletteBet.findOne({
          useMaster: true,
          where: { transactionId }
        })
      } else {
        // const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
        // Always look up by `transactionId` column (PK is BIGINT, not UUID)
        transaction = await req.context.dbModels.CasinoTransaction.findOne({
          useMaster: true,
          where: { transactionId }
        })
      }

      if (!transaction) {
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

      const toSafeUserId = (value) => {
        const parsedValue = typeof value === 'number' ? value : Number(value)

        if (!Number.isSafeInteger(parsedValue) || parsedValue <= 0) {
          throw new IBankrollValidationError('userId must be a positive safe integer')
        }

        return parsedValue
      }

      const { User: UserModel } = req.context.dbModels
      const queryUserId = req.query.userId ?? req.query.user_id
      const queryWhitelisted = req.query.whitelisted

      const bodyUserId = req.body?.user_id
      const bodyWhitelisted = req.body?.whitelisted

      const requestedUserId = queryUserId ?? bodyUserId
      const requestedWhitelisted = queryWhitelisted ?? bodyWhitelisted

      const where = {}

      if (requestedUserId !== undefined) {
        where.id = toSafeUserId(requestedUserId)
      }

      if (requestedWhitelisted !== undefined) {
        let parsedWhitelisted = requestedWhitelisted
        if (typeof parsedWhitelisted === 'string') {
          const normalized = parsedWhitelisted.toLowerCase()
          if (normalized === 'true') {
            parsedWhitelisted = true
          } else if (normalized === 'false') {
            parsedWhitelisted = false
          } else {
            throw new IBankrollValidationError('whitelisted must be true or false')
          }
        }

        if (typeof parsedWhitelisted !== 'boolean') {
          throw new IBankrollValidationError('whitelisted must be true or false')
        }

        where.whitelisted = parsedWhitelisted
      }

      const users = await UserModel.findAll({
        where,
        order: [['id', 'ASC']]
      })

      if (where.id && users.length === 0) {
        return sendResponse({ req, res, next }, {
          result: { users: [] },
          successful: false,
          serviceErrors: [{ message: 'User not found' }]
        })
      }

      const action = req.body?.action || 'update'
      const timestamp = typeof req.body?.timestamp === 'number'
        ? req.body.timestamp
        : Math.floor(Date.now() / 1000)

      const allowedKycStatuses = ['pending', 'verified', 'rejected', 'none']

      for (const user of users) {
        const userId = toSafeUserId(user.id)
        const metadata = {}

        if (user.email) {
          metadata.email = user.email
        }

        if (user.countryCode) {
          metadata.country_code = user.countryCode
        }

        const kycStatus = user.kycStatus || user.sumsubKycStatus?.basicKyc
        if (typeof kycStatus === 'string' && allowedKycStatuses.includes(kycStatus)) {
          metadata.kyc_status = kycStatus
        }

        if (user.createdAt) {
          metadata.registration_date = Math.floor(new Date(user.createdAt).getTime() / 1000)
        }

        await publishUserWhitelist({
          userId,
          username: user.userName || user.email || `user_${user.id}`,
          action,
          whitelisted: typeof user.whitelisted === 'boolean' ? user.whitelisted : true,
          timestamp,
          metadata
        })
      }

      const usersPayload = users.map(user => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        emailVerified: user.emailVerified,
        isWithdrawEnabled: user.isWithdrawEnabled,
        whitelisted: typeof user.whitelisted === 'boolean' ? user.whitelisted : true
      }))

      sendResponse({ req, res, next }, {
        result: {
          users: usersPayload,
          publishedCount: usersPayload.length
        },
        successful: true,
        serviceErrors: []
      })
    } catch (error) {
      Logger.error('Error publishing user whitelist:', error)
      next(error)
    }
  }

  /**
   * GET /api/v1/ibankroll/kafka-logs
   * List logged iBankroll Kafka payloads
   * @static
   */
  static async getKafkaLogs (req, res, next) {
    try {
      const { result, successful, errors } = await GetIBankrollKafkaLogsService.execute(req.query, req.context)

      sendResponse({ req, res, next }, {
        result,
        successful,
        serviceErrors: errors
      })
    } catch (error) {
      next(error)
    }
  }

  /**
   * GET /api/v1/ibankroll/kafka-logs/download
   * Download CSV for logged iBankroll Kafka payloads
   * @static
   */
  static async downloadKafkaLogs (req, res, next) {
    try {
      const { startDate, endDate, confirmFullDownload } = req.query
      const allowFullDownload = confirmFullDownload === 'true' || confirmFullDownload === true

      if ((!startDate || !endDate) && !allowFullDownload) {
        throw new IBankrollValidationError('startDate and endDate are required for CSV download unless confirmFullDownload=true')
      }

      const { result } = await DownloadIBankrollKafkaLogsService.execute(req.query, req.context)

      const rows = result.logs.map(log => ({
        createdAt: log.createdAt,
        kafkaTopic: log.kafkaTopic,
        kafkaKey: log.kafkaKey,
        userId: log.userId,
        username: log.username,
        whitelisted: log.whitelisted,
        betId: log.betId,
        ibankrollId: log.ibankrollId,
        amount: log.amount,
        payout: log.payout,
        currency: log.currency,
        type: log.type,
        status: log.status,
        provider: log.provider,
        gameName: log.gameName,
        betPlacedUnixTimestamp: log.betPlacedUnixTimestamp,
        balanceBefore: log.balanceBefore,
        balanceAfter: log.balanceAfter,
        edge: log.edge,
        providerType: log.providerType,
        active: log.active,
        payload: log.payload ? JSON.stringify(log.payload) : null,
        metadata: log.metadata ? JSON.stringify(log.metadata) : null
      }))

      const headers = [
        { key: 'createdAt', label: 'Created At' },
        { key: 'kafkaTopic', label: 'Kafka Topic' },
        { key: 'kafkaKey', label: 'Kafka Key' },
        { key: 'userId', label: 'User ID' },
        { key: 'username', label: 'Username' },
        { key: 'whitelisted', label: 'Whitelisted' },
        { key: 'betId', label: 'Bet ID' },
        { key: 'ibankrollId', label: 'Transaction ID' },
        { key: 'amount', label: 'Amount' },
        { key: 'payout', label: 'Payout' },
        { key: 'currency', label: 'Currency' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status' },
        { key: 'provider', label: 'Provider' },
        { key: 'gameName', label: 'Game Name' },
        { key: 'betPlacedUnixTimestamp', label: 'Bet Placed Timestamp' },
        { key: 'balanceBefore', label: 'Balance Before' },
        { key: 'balanceAfter', label: 'Balance After' },
        { key: 'edge', label: 'Edge' },
        { key: 'providerType', label: 'Provider Type' },
        { key: 'active', label: 'Active' },
        { key: 'payload', label: 'Payload' },
        { key: 'metadata', label: 'Metadata' }
      ]

      const csv = convertToCsv(rows, headers)

      Logger.info('iBankroll Kafka logs CSV downloaded', {
        adminId: req.context?.auth?.adminId,
        total: rows.length,
        filters: req.query
      })

      res.setHeader('Content-Type', 'text/csv')
      res.setHeader('Content-Disposition', 'attachment; filename="ibankroll_casino_logs.csv"')
      res.status(200).send(csv)
    } catch (error) {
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

  /**
   * GET /api/v1/ibankroll/transaction-logs
   * List logged iBankroll transaction payloads
   * @static
   */
  static async getTransactionLogs (req, res, next) {
    try {
      const { result, successful, errors } = await GetIBankrollTransactionLogsService.execute(req.query, req.context)

      sendResponse({ req, res, next }, {
        result,
        successful,
        serviceErrors: errors
      })
    } catch (error) {
      next(error)
    }
  }

  /**
   * GET /api/v1/ibankroll/transaction-logs/download
   * Download CSV for logged iBankroll transaction payloads
   * @static
   */
  static async downloadTransactionLogs (req, res, next) {
    try {
      const { startDate, endDate, confirmFullDownload } = req.query
      const allowFullDownload = confirmFullDownload === 'true' || confirmFullDownload === true

      if ((!startDate || !endDate) && !allowFullDownload) {
        throw new IBankrollValidationError('startDate and endDate are required for CSV download unless confirmFullDownload=true')
      }

      const { result } = await DownloadIBankrollTransactionLogsService.execute(req.query, req.context)

      const rows = result.logs.map(log => ({
        createdAt: log.createdAt,
        kafkaTopic: log.kafkaTopic,
        kafkaKey: log.kafkaKey,
        userId: log.userId,
        whitelisted: log.whitelisted,
        transactionId: log.transactionId,
        messageId: log.messageId,
        amount: log.amount,
        currency: log.currency,
        type: log.type,
        status: log.status,
        transactionUnixTimestamp: log.transactionUnixTimestamp,
        processedAmount: log.processedAmount,
        processedCurrency: log.processedCurrency,
        paymentMethod: log.paymentMethod,
        paymentProvider: log.paymentProvider,
        payload: log.payload ? JSON.stringify(log.payload) : null,
        metadata: log.metadata ? JSON.stringify(log.metadata) : null
      }))

      const headers = [
        { key: 'createdAt', label: 'Created At' },
        { key: 'kafkaTopic', label: 'Kafka Topic' },
        { key: 'kafkaKey', label: 'Kafka Key' },
        { key: 'userId', label: 'User ID' },
        { key: 'whitelisted', label: 'Whitelisted' },
        { key: 'transactionId', label: 'Transaction ID' },
        { key: 'messageId', label: 'Message ID' },
        { key: 'amount', label: 'Amount' },
        { key: 'currency', label: 'Currency' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status' },
        { key: 'transactionUnixTimestamp', label: 'Transaction Timestamp' },
        { key: 'processedAmount', label: 'Processed Amount' },
        { key: 'processedCurrency', label: 'Processed Currency' },
        { key: 'paymentMethod', label: 'Payment Method' },
        { key: 'paymentProvider', label: 'Payment Provider' },
        { key: 'payload', label: 'Payload' },
        { key: 'metadata', label: 'Metadata' }
      ]

      const csv = convertToCsv(rows, headers)

      Logger.info('iBankroll transaction logs CSV downloaded', {
        adminId: req.context?.auth?.adminId,
        total: rows.length,
        filters: req.query
      })

      res.setHeader('Content-Type', 'text/csv')
      res.setHeader('Content-Disposition', 'attachment; filename="ibankroll_transaction_logs.csv"')
      res.status(200).send(csv)
    } catch (error) {
      next(error)
    }
  }

  /**
   * POST /api/v1/ibankroll/transactions
   * Publish a deposit/withdrawal transaction
   * @static
   * @param {object} req
   * @param {object} res
   * @param {function} next
   */
  static async publishTransaction (req, res, next) {
    try {
      Logger.info('Received transaction publish request:', req.body)
      const defaultClientName = config.get('iBankroll.clientName')
      const clientName = req.body.client_name || defaultClientName

      // Basic sanitization to satisfy schema types
      const amount = typeof req.body.amount === 'string' ? Number(req.body.amount) : req.body.amount
      const processedAmount = typeof req.body.processed_amount === 'string' ? Number(req.body.processed_amount) : req.body.processed_amount
      const currency = (req.body.currency || '').toString().toUpperCase()
      const processedCurrency = req.body.processed_currency ? req.body.processed_currency.toString().toUpperCase() : req.body.processed_currency

      const result = await publishTransaction({
        transaction_id: req.body.transaction_id,
        message_id: req.body.message_id,
        client_name: clientName,
        user_id: String(req.body.user_id),
        type: req.body.type,
        status: req.body.status,
        amount,
        currency,
        processed_amount: processedAmount,
        processed_currency: processedCurrency,
        payment_method: req.body.payment_method,
        payment_provider: req.body.payment_provider,
        transaction_unix_timestamp: req.body.transaction_unix_timestamp,
        metadata: req.body.metadata || {}
      })

      sendResponse({ req, res, next }, {
        result,
        successful: true,
        serviceErrors: []
      })
    } catch (error) {
      Logger.error('Error publishing transaction:', error)
      next(error)
    }
  }
}
