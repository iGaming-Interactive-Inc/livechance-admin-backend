import { sendResponse } from '../../helpers/response.helpers'
import GetAllGameSettingService from '../../services/games/getAllGameSettings.service'
import GetAllGamesService from '../../services/games/getGameList.service'
import GetGameSettingDetailsService from '../../services/games/getGameSettingDetails.service'
import RestartAtomicRouletteService from '../../services/games/restartAtomicRoulette.service'
import UpdateGameSettingService from '../../services/games/updateGameSetting.service'

/**
 * Game Controller for handling all the request of /game path
 *
 * @export
 * @class GameController
 */
export default class GameController {
  /**
   * Controller method to handle the request for /update-game-setting path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof GameController
   */
  static async updateGameSetting (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateGameSettingService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /all-game-settings path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof GameController
 */
  static async getAllGameSettings (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllGameSettingService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /game-setting-details path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof GameController
*/
  static async getGameSettingDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetGameSettingDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request to get game details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof GameController
   */
  static async getGameList (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllGamesService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request to restart atomic roulette
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof GameController
   */
  static async restartAtomicRoulette (req, res, next) {
    try {
      const { result, successful, errors } = await RestartAtomicRouletteService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
