import { sendResponse } from '../../helpers/response.helpers'
import CreateWonderGirlService from '../../services/wonderGirls/createWonderGirl.service'
import DeleteWonderGirlService from '../../services/wonderGirls/deleteWonderGirl.service'
import GetAllWonderGirlsService from '../../services/wonderGirls/getAllWonderGirls.service'
import GetWonderGirlDetailsService from '../../services/wonderGirls/getWonderGirlDetails.service'
import UpdateWonderGirlStatusService from '../../services/wonderGirls/updateWonderGirlStatus.service'

/**
 * Wonder Girls Controller for handling all the request of /wonder-girls path
 *
 * @export
 * @class WonderGirlsController
 */
export default class WonderGirlsController {
  /**
   * Controller method to handle the request for /create path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof WonderGirlsController
   */
  static async createWonderGirl (req, res, next) {
    try {
      const { result, successful, errors } = await CreateWonderGirlService.execute({ ...req.body, files: req.files }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /update-status path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof WonderGirlsController
 */
  static async updateWonderGirlStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateWonderGirlStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /list path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof WonderGirlsController
 */
  static async getAllWonderGirls (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllWonderGirlsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /details path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof WonderGirlsController
 */
  static async getWonderGirlDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetWonderGirlDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /delete path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof WonderGirlsController
 */
  static async deleteWonderGirl (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteWonderGirlService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
