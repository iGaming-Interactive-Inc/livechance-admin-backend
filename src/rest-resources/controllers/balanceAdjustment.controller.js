import { sendResponse } from '../../helpers/response.helpers'
import CreateCreditBalanceAdjustmentService from '../../services/balanceAdjustment/createCreditBalanceAdjustment.service'
import CreateDebitBalanceAdjustmentService from '../../services/balanceAdjustment/createDebitBalalnceAdjustment.service'

/**
 * Balance Adjustment Controller for handling all the request of /demo path
 *
 * @export
 * @class BalanceAdjustmentController
 */
export default class BalanceAdjustmentController {
  /**
   * Controller method to handle the request for /credit path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof BalanceAdjustmentController
   */
  static async CreditBalanceAdjustment (req, res, next) {
    try {
      const { result, successful, errors } = await CreateCreditBalanceAdjustmentService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /credit path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof BalanceAdjustmentController
   */
  static async DebitBalanceAdjustment (req, res, next) {
    try {
      const { result, successful, errors } = await CreateDebitBalanceAdjustmentService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
