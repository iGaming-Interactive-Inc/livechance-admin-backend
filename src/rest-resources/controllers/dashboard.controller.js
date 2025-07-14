import { sendResponse } from '../../helpers/response.helpers'
import GetPlacedBetsService from '../../services/dashboard/getPlacedBets.service'
import GetPlayerReportService from '../../services/dashboard/getPlayerReport.service'
import GetTransactionsService from '../../services/dashboard/getTransactions.service'
import GetFinancialReportService from '../../services/dashboard/getFinancialReport.service'
import GetLoggedInUserCountService from '../../services/dashboard/getLoggedInUserCount.service'
import GetProfitAndLossReportService from '../../services/dashboard/getProfitAndLossReport.service'
import GetRegisteredUserCountService from '../../services/dashboard/getRegisteredUserCount.service'

/**
 * Dashboard Controller for handling all the request of /dashboard path
 *
 * @export
 * @class DashboardController
 */
export default class DashboardController {
  /**
   * Controller method to handle the request for /transactions path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof DashboardController
   */
  static async getTransactions (req, res, next) {
    try {
      const { result, successful, errors } = await GetTransactionsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /placed-bets path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof DashboardController
   */
  static async getPlacedBets (req, res, next) {
    try {
      const { result, successful, errors } = await GetPlacedBetsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /registered-user
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof DashboardController
   */
  static async getRegisteredUserCount (req, res, next) {
    try {
      const { result, successful, errors } = await GetRegisteredUserCountService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /loggedin-user
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof DashboardController
   */
  static async getLoggedInUserCount (req, res, next) {
    try {
      const { result, successful, errors } = await GetLoggedInUserCountService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /player-report
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof DashboardController
   */
  static async getPlayerReport (req, res, next) {
    try {
      const { result, successful, errors } = await GetPlayerReportService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /financial-report
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof DashboardController
   */
  static async getFinancialReport (req, res, next) {
    try {
      const { result, successful, errors } = await GetFinancialReportService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /pnl-report
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof DashboardController
   */
  static async getProfitAndLossReport (req, res, next) {
    try {
      const { result, successful, errors } = await GetProfitAndLossReportService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
