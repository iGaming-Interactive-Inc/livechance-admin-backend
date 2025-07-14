
import { sendResponse } from '../../helpers/response.helpers'
import CreateSponsorService from '../../services/sponsors/createSponsor.service'
import DeleteSponsorService from '../../services/sponsors/deleteSponsors.service'
import GetAllSponsorService from '../../services/sponsors/getAllSponsors.service'
import GetSponsorDetailService from '../../services/sponsors/getSponsorDetail.service'
import UpdateSponsorService from '../../services/sponsors/updateSponsor.service'
import UpdateSponsorStatusService from '../../services/sponsors/updateSponsorStatus.service'

/**
 * AdSponsor Controller for handling all the request of /ad-sponsor path
 *
 * @export
 * @class AdSponsorController
 */
export default class AdSponsorController {
  /**
   * Controller method to handle the request for /list path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdSponsorController
   */
  static async getAllAdSponsors (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllSponsorService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /detail path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdSponsorController
   */
  static async getAdSponsorDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetSponsorDetailService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to create sponsor
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdSponsorController
   */
  static async createAdSponsor (req, res, next) {
    try {
      const { result, successful, errors } = await CreateSponsorService.execute({ ...req.body, file: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to edit sponsor
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdSponsorController
   */
  static async editAdSponsor (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateSponsorService.execute({ ...req.body, file: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to delete sponsor
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdSponsorController
   */
  static async deleteAdSponsor (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteSponsorService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to change sponsor status
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdSponsorController
   */
  static async updateAdSponsorStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateSponsorStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
