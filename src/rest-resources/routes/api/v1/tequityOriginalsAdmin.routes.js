import express from 'express'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import TequityOriginalsAdminController from '../../../controllers/tequityOriginalsAdmin.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'

const tequityOriginalsAdminRoutes = express.Router()

const gameStatusUpdateSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      gameId: { type: 'string' },
      status: { type: 'boolean' }
    },
    required: ['gameId', 'status']
  },
}

/**
 * Tequity Originals Admin Routes
 *
 * These routes handle administrative operations for Tequity Originals
 * integration including game imports, status checks, and configuration
 * management.
 *
 * Base URL: /api/v1/admin/tequity-originals
 */

/**
 * GET /api/v1/admin/tequity-originals/status
 *
 * Get integration status including:
 * - Configuration status
 * - Total games count
 * - Provider information
 * - Last sync timestamp
 */
tequityOriginalsAdminRoutes
  .route('/status')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    TequityOriginalsAdminController.getStatus,
    responseValidationMiddleware()
  )

/**
 * GET /api/v1/admin/tequity-originals/test-connection
 *
 * Test Tequity Originals API connection
 * Validates configuration and HMAC generation
 */
// tequityOriginalsAdminRoutes
//   .route('/test-connection')
//   .get(
//     contextMiddleware(),
//     authenticationMiddleWare,
//     requestValidationMiddleware(),
//     TequityOriginalsAdminController.testConnection,
//     responseValidationMiddleware()
//   )

/**
 * GET /api/v1/admin/tequity-originals/configuration
 *
 * Get current configuration (with masked sensitive data)
 * Returns:
 * - Base host
 * - Operator ID
 * - Wallet ID
 * - Bet limits
 * - Environment
 */
// tequityOriginalsAdminRoutes
//   .route('/configuration')
//   .get(
//     contextMiddleware(),
//     authenticationMiddleWare,
//     requestValidationMiddleware(),
//     TequityOriginalsAdminController.getConfiguration,
//     responseValidationMiddleware()
//   )

/**
 * POST /api/v1/admin/tequity-originals/import-games
 *
 * Import games from Tequity Originals
 * Fetches games from API or uses default configuration
 * Creates/updates providers, categories, and games
 *
 * Response:
 * - Stats including total, new, and updated games
 * - Any errors encountered during import
 */
tequityOriginalsAdminRoutes
  .route('/import-games')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    TequityOriginalsAdminController.importGames,
    responseValidationMiddleware()
  )

/**
 * GET /api/v1/admin/tequity-originals/games
 *
 * List all casino games from Tequity Originals
 *
 * Query Parameters:
 * - page: Page number (default: 1)
 * - limit: Results per page (default: 20)
 * - search: Search by game name (optional)
 *
 * Response:
 * - List of games with provider and category info
 * - Pagination metadata
 */
tequityOriginalsAdminRoutes
  .route('/games')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    TequityOriginalsAdminController.listGames,
    responseValidationMiddleware()
  )

/**
 * PUT /api/v1/admin/tequity-originals/games/:gameId/status
 *
 * Update game status (enable/disable)
 *
 * Request Body:
 * - status: boolean (true to enable, false to disable)
 *
 * Response:
 * - Updated game information
 */
tequityOriginalsAdminRoutes
  .route('/update-game-status')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(gameStatusUpdateSchema),
    TequityOriginalsAdminController.updateGameStatus,
    responseValidationMiddleware()
  )

export default tequityOriginalsAdminRoutes
