import LoginService from '../../services/auth/login.service'
import LogoutService from '../../services/auth/logout.service'
import { sendResponse } from '../../helpers/response.helpers'

/**
 * Auth Controller for handling all the request of /auth path
 *
 * @export
 * @class AuthController
 */
export default class AuthController {
  /**
   * Controller method to handle the request for /login path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AuthController
   */
  static async login (req, res, next) {
    try {
      const { result, successful, errors } = await LoginService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /logout path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AuthController
   */
  static async logout (req, res, next) {
    try {
      const { result, successful, errors } = await LogoutService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
