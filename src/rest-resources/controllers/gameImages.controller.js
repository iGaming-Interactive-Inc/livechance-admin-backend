import { sendResponse } from '../../helpers/response.helpers'
import CreateGameImageService from '../../services/gameImages/createGameImage.service'
import DeleteGameImageService from '../../services/gameImages/deleteGameImage.service'
import GetAllGameImageService from '../../services/gameImages/getAllGameImage.service'
import GetGameImageDetailsService from '../../services/gameImages/getGameImage.service'
import UpdateGameImageService from '../../services/gameImages/updateGameImage.service'

/**
 * Game Images Controller for handling all the request of /game-images path
 *
 * @export
 * @class GameImagesController
 */
export default class GameImagesController {
  /**
   * Controller method to handle the request for /create path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof GameImagesController
   */
  static async createGameImage (req, res, next) {
    try {
      const { result, successful, errors } = await CreateGameImageService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /update
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof GameImagesController
 */
  static async updateGameImage (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateGameImageService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /list
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof GameImagesController
 */
  static async getAllGameImages (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllGameImageService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /details
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof GameImagesController
 */
  static async getGameImageDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetGameImageDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /delete
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof GameImagesController
 */
  static async deleteGameImage (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteGameImageService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
