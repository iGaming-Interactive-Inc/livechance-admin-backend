import { sendResponse } from '../../helpers/response.helpers'
import ApprovedWithdrawRequestService from '../../services/withdrawalRequest/approvedWithdrawRequest.service'
import GetWithdrawRequestsService from '../../services/withdrawalRequest/getWithdrawRequests.service'
import RejectedWithdrawRequestService from '../../services/withdrawalRequest/rejectedWithdrawRequest.service'

/**
 * Withdraw Request Controller for handling all the request of /withdraw-request path
 *
 * @export
 * @class WithdrawRequestController
 */
export default class WithdrawRequestController {
  /**
   * Controller method to handle the request for /approved path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof WithdrawRequestController
   */
  static async approvedWithdrawRequest (req, res, next) {
    try {
      const { result, successful, errors } = await ApprovedWithdrawRequestService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /rejected path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof WithdrawRequestController
 */
  static async rejectedWithdrawRequest (req, res, next) {
    try {
      const { result, successful, errors } = await RejectedWithdrawRequestService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /all-withdraw-requests path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof WithdrawRequestController
 */
  static async getAllWithdrawRequests (req, res, next) {
    try {
      const { result, successful, errors } = await GetWithdrawRequestsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
