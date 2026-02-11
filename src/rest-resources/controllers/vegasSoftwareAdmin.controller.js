import VegasGameImportService from '../../services/vegasSoftware/vegasGameImport.service'
import config from '../../configs/app.config'
import { sendResponse } from '../../helpers/response.helpers'
import VegasGetGamesService from '../../services/vegasSoftware/vegasGetGames.service'
import ListCasinoGamesService from '../../services/vegasSoftware/getAllCasinoGames.service'
import GetStatusService from '../../services/vegasSoftware/getStatus.service'
import TestConnectionService from '../../services/vegasSoftware/testConnection.service'
import GetAllCasinoGameTransaction from '../../services/vegasSoftware/getAllCasinoGameTransaction.service'
import UpdateCasinoGameStatusService from '../../services/vegasSoftware/updateCasinoGameStatus.service'
import UpdateCasinoGameProviderTypeService from '../../services/vegasSoftware/updateCasinoGameProviderType.service'
import UpdateCasinoGameRtpService from '../../services/vegasSoftware/updateCasinoGameRtp.service'
/**
 * Vegas Software Admin Controller
 *
 * Handles administrative operations for Vegas Software integration
 * including game imports, provider management, and system configuration
 */
export default class VegasSoftwareAdminController {
  /**
   * Import games from Vegas Software API
   */
  static async importGames (req, res, next) {
    try {
      const { result, successful, errors } = await VegasGameImportService.execute({}, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /list-casino-games path
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof St8CasinoController
    */
  static async listCasinoGames (req, res, next) {
    try {
      const { result, successful, errors } = await ListCasinoGamesService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Get Vegas Software games
   */
  static async getGames (req, res, next) {
    try {
      console.log('getGames')
      const { result, successful, errors } = await VegasGetGamesService.execute({}, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Get Vegas Software integration status
   */
  static async getStatus (req, res, next) {
    try {
      const { result, successful, errors } = await GetStatusService.execute({}, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Test Vegas Software API connection
   */
  static async testConnection (req, res, next) {
    try {
      const { result, successful, errors } = await TestConnectionService.execute({}, req.context)
      console.log(result)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Get Vegas Software configuration
   */
  static async getConfiguration (req, res, next) {
    try {
      const configuration = {
        baseHost: config.get('vegasSoftware.baseHost'),
        apiKey: config.get('vegasSoftware.apiKey') ? '***configured***' : 'missing',
        secretKey: config.get('vegasSoftware.secretKey') ? '***configured***' : 'missing',
        siteId: config.get('vegasSoftware.siteId'),
        gameLaunchBaseUrl: config.get('vegasSoftware.gameLaunchBaseUrl'),
        environment: process.env.NODE_ENV || 'development'
      }

      res.status(200).json(configuration)
    } catch (error) {
      console.error('Error getting Vegas Software configuration:', error)
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /update-casino-game-status path
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof VegasSoftwareAdminController
    */
  static async updateCasinoGameStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCasinoGameStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /update-casino-game-providerType path
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof VegasSoftwareAdminController
    */
  static async updateCasinoGameProviderType (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCasinoGameProviderTypeService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /update-casino-game-rtp path
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof VegasSoftwareAdminController
    */
  static async updateCasinoGameRtp (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCasinoGameRtpService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /get-all-casino-transactions path
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof VegasSoftwareAdminController
    */
  static async getAllCasinoTransaction (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllCasinoGameTransaction.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
