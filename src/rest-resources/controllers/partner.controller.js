import { sendResponse } from '../../helpers/response.helpers'
import GetPartnersDetailService from '../../services/partner/getPartnersDetails.service'

/**
 * Partner Controller for handling all the request of /get-affiliate-partners
 *
 * @export
 * @class PartnerController
 */
export default class PartnerController {
  /**
   * Controller method to fetch all admin details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof PartnerController
   */
  static async getPartnersDetailsService (req, res, next) {
    try {
      const { result, successful, errors } = await GetPartnersDetailService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
