import TequityGameImportService from '../../services/tequityOriginals/tequityGameImport.service'
import TequityGetStatusService from '../../services/tequityOriginals/tequityGetStatus.service'
import TequityTestConnectionService from '../../services/tequityOriginals/tequityTestConnection.service'
import TequityGetConfigurationService from '../../services/tequityOriginals/tequityGetConfiguration.service'
import TequityListGamesService from '../../services/tequityOriginals/tequityListGames.service'
import TequityUpdateGameStatusService from '../../services/tequityOriginals/tequityUpdateGameStatus.service'
import { sendResponse } from '../../helpers/response.helpers'

/**
 * Tequity Originals Admin Controller
 *
 * Handles administrative operations for Tequity Originals integration
 * including game imports, provider management, and system configuration
 */
export default class TequityOriginalsAdminController {
  /**
   * Import games from Tequity Originals
   *
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware function
   */
  static async importGames (req, res, next) {
    try {
      console.log('[Tequity Admin] Starting game import...')

      const { result, successful, errors } = await TequityGameImportService.execute({}, req.context)

      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      console.error('[Tequity Admin] Error in importGames:', error)
      next(error)
    }
  }

  /**
   * Get Tequity Originals integration status
   *
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware function
   */
  static async getStatus (req, res, next) {
    try {
      console.log('[Tequity Admin] Getting status...')

      const { result, successful, errors } = await TequityGetStatusService.execute({}, req.context)

      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      console.error('[Tequity Admin] Error in getStatus:', error)
      next(error)
    }
  }

  /**
   * Test Tequity Originals API connection
   *
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware function
   */
  static async testConnection (req, res, next) {
    try {
      console.log('[Tequity Admin] Testing connection...')

      const { result, successful, errors } = await TequityTestConnectionService.execute({}, req.context)

      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      console.error('[Tequity Admin] Error in testConnection:', error)
      next(error)
    }
  }

  /**
   * Get Tequity Originals configuration
   *
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware function
   */
  static async getConfiguration (req, res, next) {
    try {
      console.log('[Tequity Admin] Getting configuration...')

      const { result, successful, errors } = await TequityGetConfigurationService.execute({}, req.context)

      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      console.error('[Tequity Admin] Error in getConfiguration:', error)
      next(error)
    }
  }

  /**
   * List all casino games from Tequity Originals
   *
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware function
   */
  static async listGames (req, res, next) {
    try {
      console.log('[Tequity Admin] Listing games...')

      const { page, limit, search } = req.query

      const { result, successful, errors } = await TequityListGamesService.execute(
        {
          page: page ? parseInt(page) : 1,
          limit: limit ? parseInt(limit) : 20,
          search: search || ''
        },
        req.context
      )

      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      console.error('[Tequity Admin] Error in listGames:', error)
      next(error)
    }
  }

  /**
   * Update game status
   *
   * @static
   * @param {object} req - Request object
   * @param {object} res - Response object
   * @param {function} next - Next middleware function
   */
  static async updateGameStatus (req, res, next) {
    try {
      console.log('[Tequity Admin] Updating game status...')

      const { status, gameId } = req.body

      const { result, successful, errors } = await TequityUpdateGameStatusService.execute(
        {
          gameId: parseInt(gameId),
          status: status
        },
        req.context
      )

      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      console.error('[Tequity Admin] Error in updateGameStatus:', error)
      next(error)
    }
  }
}
