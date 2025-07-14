import { sendResponse } from '../../helpers/response.helpers'
import CreateMonitorService from '../../services/betterStack/createMonitor.service'
import GetMonitorsService from '../../services/betterStack/getAllExisitngMonitor.service'
import GetMonitorByIdService from '../../services/betterStack/getSingleMonitor.service'
import DeleteMonitorService from '../../services/betterStack/deleteExistingMonitor.service'
/**
 * Admin Controller for handling all the request of /admin path
 *
 * @export
 * @class AdminController
 */
export default class BetterStackController {
  /**
   * Controller method to create admin for /create path
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof MonitorController
   */
  static async createMonitor (req, res, next) {
    try {
      const { result, successful, errors } = await CreateMonitorService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
  /**
   * Controller method to create admin for /create path
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof MonitorController
   */

  static async getAllExistingMonitor (req, res, next) {
    try {
      const { result, successful, errors } = await GetMonitorsService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
  /**
   * Controller method to create admin for /create path
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof MonitorController
   */

  static async getSingleMonitor (req, res, next) {
    try {
      const { result, successful, errors } = await GetMonitorByIdService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
  /**
   * Controller method to create admin for /create path
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof MonitorController
   */

  static async deleteMonitor (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteMonitorService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
