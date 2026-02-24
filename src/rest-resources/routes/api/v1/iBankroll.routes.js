'use strict'

import express from 'express'
import IBankrollController from '../../../controllers/iBankroll.controller'
import contextMiddleware from '../../../middlewares/context.middleware'
import basicAuthMiddleware from '../../../middlewares/basicAuth.middleware'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import { checkPermission } from '../../../middlewares/checkPermission.middleware'

const iBankrollRoutes = express.Router()

/**
 * POST /api/v1/ibankroll/casino-bet
 * Publish a casino bet to iBankroll Kafka
 * Requires Basic Auth for internal service calls
 */
iBankrollRoutes
  .route('/casino-bet')
  .post(
    contextMiddleware(),
    basicAuthMiddleware(),
    IBankrollController.publishCasinoBet,
    responseValidationMiddleware()
  )

/**
 * POST /api/v1/ibankroll/casino-bet/transaction/:transactionId
 * Publish a casino bet from transaction ID
 * Requires Basic Auth for internal service calls
 */
iBankrollRoutes
  .route('/casino-bet/transaction/:transactionId')
  .post(
    contextMiddleware(),
    basicAuthMiddleware(),
    IBankrollController.publishCasinoBetFromTransaction,
    responseValidationMiddleware()
  )

/**
 * POST /api/v1/ibankroll/casino-bet/aggregate/:roundId
 * Aggregate and publish casino bets for a round
 * Requires Basic Auth for internal service calls
 */
iBankrollRoutes
  .route('/casino-bet/aggregate/:roundId')
  .post(
    contextMiddleware(),
    basicAuthMiddleware(),
    IBankrollController.aggregateCasinoBets,
    responseValidationMiddleware()
  )

/**
 * POST /api/v1/ibankroll/whitelist-user
 * Publish user whitelist update
 * Requires Basic Auth for internal service calls
 */
iBankrollRoutes
  .route('/whitelist-user')
  .post(
    contextMiddleware(),
    authenticationMiddleWare,
    IBankrollController.publishUserWhitelist,
    responseValidationMiddleware()
  )

/**
 * GET /api/v1/ibankroll/health
 * Check iBankroll Kafka connection health
 * Public endpoint for monitoring
 */
iBankrollRoutes
  .route('/health')
  .get(
    contextMiddleware(),
    IBankrollController.health,
    responseValidationMiddleware()
  )

/**
 * POST /api/v1/ibankroll/test
 * Test Kafka connection and publish a test message
 * Requires Basic Auth for internal service calls
 */
iBankrollRoutes
  .route('/test')
  .post(
    contextMiddleware(),
    basicAuthMiddleware(),
    IBankrollController.test,
    responseValidationMiddleware()
  )

/**
 * POST /api/v1/ibankroll/transactions
 * Publish a deposit/withdrawal transaction to iBankroll Kafka
 * Requires Basic Auth for internal service calls
 */
iBankrollRoutes
  .route('/transactions')
  .post(
    contextMiddleware(),
    basicAuthMiddleware(),
    IBankrollController.publishTransaction,
    responseValidationMiddleware()
  )

/**
 * GET /api/v1/ibankroll/kafka-logs
 * List iBankroll Kafka logs
 */
iBankrollRoutes
  .route('/kafka-logs')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    IBankrollController.getKafkaLogs,
    responseValidationMiddleware()
  )

/**
 * GET /api/v1/ibankroll/kafka-logs/download
 * Download iBankroll Kafka logs CSV
 */
iBankrollRoutes
  .route('/kafka-logs/download')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    IBankrollController.downloadKafkaLogs
  )

/**
 * GET /api/v1/ibankroll/transaction-logs
 * List iBankroll transaction logs
 */
iBankrollRoutes
  .route('/transaction-logs')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    IBankrollController.getTransactionLogs,
    responseValidationMiddleware()
  )

/**
 * GET /api/v1/ibankroll/transaction-logs/download
 * Download iBankroll transaction logs CSV
 */
iBankrollRoutes
  .route('/transaction-logs/download')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    IBankrollController.downloadTransactionLogs
  )

export default iBankrollRoutes
