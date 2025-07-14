import { sendResponse } from '../../helpers/response.helpers'
import GetAllCurrencyService from '../../services/currencies/getAllCurrencies.service'

/**
 * Currency Controller for handling all the request of /currencies path
 *
 * @export
 * @class CurrencyController
 */
export default class CurrencyController {
  /**
   * Controller method to handle the request for /list path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CurrencyController
   */
  static async getAllCurrencies (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllCurrencyService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
