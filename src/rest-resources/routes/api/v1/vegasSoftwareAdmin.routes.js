import express from 'express'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import VegasSoftwareAdminController from '../../../controllers/vegasSoftwareAdmin.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'

const vegasSoftwareAdminRoutes = express.Router()

/**
 * Vegas Software Admin Routes
 *
 * These routes handle administrative operations for Vegas Software
 * integration including game imports, status checks, and configuration
 * management.
 */

// Get integration status
vegasSoftwareAdminRoutes
  .route('/status')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.getStatus,
    responseValidationMiddleware()
  )

// Test API connection
vegasSoftwareAdminRoutes
  .route('/test-connection')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.testConnection,
    responseValidationMiddleware()
  )

// Get configuration (masked sensitive data)
vegasSoftwareAdminRoutes
  .route('/configuration')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.getConfiguration,
    responseValidationMiddleware()
  )

// Import games from Vegas Software
vegasSoftwareAdminRoutes
  .route('/import-games')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.importGames,
    responseValidationMiddleware()
  )

// Get Vegas Software games
vegasSoftwareAdminRoutes
  .route('/get-casino-games')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.getGames,
    responseValidationMiddleware()
  )

// list-casino-games
vegasSoftwareAdminRoutes
  .route('/list-casino-games')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.listCasinoGames,
    responseValidationMiddleware()
  )

// Update casino game status (enable/disable)
vegasSoftwareAdminRoutes
  .route('/update-casino-game-status')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.updateCasinoGameStatus,
    responseValidationMiddleware()
  )

// Update casino game providerType
vegasSoftwareAdminRoutes
  .route('/update-casino-game-providerType')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.updateCasinoGameProviderType,
    responseValidationMiddleware()
  )

// Update casino game RTP
vegasSoftwareAdminRoutes
  .route('/update-casino-game-rtp')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.updateCasinoGameRtp,
    responseValidationMiddleware()
  )

vegasSoftwareAdminRoutes
  .route('/casino-transactions')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    VegasSoftwareAdminController.getAllCasinoTransaction,
    responseValidationMiddleware()
  )

export default vegasSoftwareAdminRoutes
