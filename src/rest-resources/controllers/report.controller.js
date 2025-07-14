import { sendResponse } from '../../helpers/response.helpers'
import GetCrashGameReportService from '../../services/report/getCrashGameReport.service'

/**
 * Report Controller for handling all the request of /report path
 *
 * @export
 * @class ReportController
 */
export default class ReportController {
  /**
   * Controller method to fetch crash game report for /crash-games-report path
   *
   * @static
   * @param {object} req - object contains all the data need to update sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof ReportController
   */
  static async getCrashReports (req, res, next) {
    try {
      const { result, successful, errors } = await GetCrashGameReportService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
