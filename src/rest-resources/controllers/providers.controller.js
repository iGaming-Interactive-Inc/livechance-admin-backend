import { sendResponse } from '../../helpers/response.helpers'
import UpdateProviderCountryService from '../../services/providers/addGameProviderCountry.service'

/**
 * Partner Controller for handling all the request of /get-affiliate-partners
 *
 * @export
 * @class PartnerController
 */
export default class ProviderController {
  /**
   * Controller method to fetch all admin details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof PartnerController
   */
  static async updateProviderCountryService (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateProviderCountryService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
