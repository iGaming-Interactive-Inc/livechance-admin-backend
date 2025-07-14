import { sendResponse } from '../../helpers/response.helpers'
import ListCasinoGamesService from '../../services/st8Casino/getAllCasinoGames.service'
import GetCasinoGameService from '../../services/st8Casino/getAllCasinoGameTransaction.service'
import St8GetGameService from '../../services/st8Casino/st8GetGame.service'
import UpdateCasinoGameStatusService from '../../services/st8Casino/updateCasinoGameStatus.service'
// GetCasinoGameService
/**
 * St8Casino Controller for handling all the request of /st8-casino path
 *
 * @export
 * @class St8CasinoController
 */
export default class St8CasinoController {
  /**
 * Controller method to handle the request for /get-casino-games path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof St8CasinoController
 */
  static async getGames (req, res, next) {
    try {
      const { result, successful, errors } = await St8GetGameService.execute(req.query, req.context)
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
  static async listGames (req, res, next) {
    try {
      const { result, successful, errors } = await ListCasinoGamesService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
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
* @memberof St8CasinoController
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
* Controller method to handle the request for /update-casino-game-status path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof St8CasinoController
*/
  static async getCasinoGame (req, res, next) {
    try {
      const { result, successful, errors } = await GetCasinoGameService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
