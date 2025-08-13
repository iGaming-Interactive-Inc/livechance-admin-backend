import express from 'express'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import VegasSoftwareAdminController from '../../../controllers/vegasSoftwareAdmin.controller'

const vegasSoftwareAdminRoutes = express.Router()

/**
 * Vegas Software Admin Routes
 *
 * These routes handle administrative operations for Vegas Software
 * integration including game imports, status checks, and configuration
 * management.
 */

// Health check endpoint
vegasSoftwareAdminRoutes
  .route('/health')
  .get(
    contextMiddleware(true),
    VegasSoftwareAdminController.healthCheck
  )

// Get integration status
vegasSoftwareAdminRoutes
  .route('/status')
  .get(
    contextMiddleware(true),
    VegasSoftwareAdminController.getStatus
  )

// Test API connection
vegasSoftwareAdminRoutes
  .route('/test-connection')
  .get(
    contextMiddleware(true),
    VegasSoftwareAdminController.testConnection
  )

// Get configuration (masked sensitive data)
vegasSoftwareAdminRoutes
  .route('/configuration')
  .get(
    contextMiddleware(true),
    VegasSoftwareAdminController.getConfiguration
  )

// Import games from Vegas Software
vegasSoftwareAdminRoutes
  .route('/import-games')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    VegasSoftwareAdminController.importGames,
    responseValidationMiddleware()
  )

export default vegasSoftwareAdminRoutes
