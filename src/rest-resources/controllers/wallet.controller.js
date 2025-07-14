import { sendResponse } from '../../helpers/response.helpers'
import ManualCurrencyDeposit from '../../services/wallet/manualCurrencyDeposit.service'

/**
 * Wallet Controller for handling all the request of /wallets path
 *
 * @export
 * @class WalletController
 */
export default class WalletController {
  /**
   * Controller method to handle the request for /manual-currency-deposit path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof WalletController
   */
  static async manualCurrencyDeposit (req, res, next) {
    try {
      const { result, successful, errors } = await ManualCurrencyDeposit.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
