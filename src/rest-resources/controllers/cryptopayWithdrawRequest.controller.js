import { sendResponse } from '../../helpers/response.helpers'
import ApprovedWithdrawRequestService from '../../services/cryptopayWithdrawalRequest/approvedWithdrawRequest.service'
import RejectedWithdrawRequestService from '../../services/cryptopayWithdrawalRequest/rejectWithdrawRequest.service'
// import GetWithdrawRequestsService from '../../services/withdrawalRequest/getWithdrawRequests.service'

/**
 * Withdraw Request Controller for handling all the request of /withdraw-request path
 *
 * @export
 * @class CryptoPayWithdrawRequestController
 */
export default class CryptoPayWithdrawRequestController {
  /**
   * Controller method to handle the request for /approved path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CryptoPayWithdrawRequestController
   */
  static async approvedWithdrawRequest (req, res, next) {
    try {
      const { result, successful, errors } = await ApprovedWithdrawRequestService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      if (+error.response.data.error.details[0].errorCode === 422) {
        return res.status(422).json(error.response.data.error.details[0])
      }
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
 * @memberof CryptoPayWithdrawRequestController
 */
  static async rejectedWithdrawRequest (req, res, next) {
    try {
      const { result, successful, errors } = await RejectedWithdrawRequestService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  //   /**
  //  * Controller method to handle the request for /all-withdraw-requests path
  //  *
  //  * @static
  //  * @param {object} req - object contains all the request params sent from the client
  //  * @param {object} res - object contains all the response params sent to the client
  //  * @param {function} next - function to execute next middleware
  //  * @memberof WithdrawRequestController
  //  */
  //   static async getAllWithdrawRequests (req, res, next) {
  //     try {
  //       const { result, successful, errors } = await GetWithdrawRequestsService.execute(req.query, req.context)
  //       sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
  //     } catch (error) {
  //       next(error)
  //     }
  //   }
}
