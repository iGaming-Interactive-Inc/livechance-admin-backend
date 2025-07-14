import { sendResponse } from '../../helpers/response.helpers'
import CreateCmsService from '../../services/cms/createCms.service'
import GetAllCmsService from '../../services/cms/getAllCms.service'
import GetCmsDetailsService from '../../services/cms/getCms.service'
import UpdateCmsService from '../../services/cms/updateCms.service'
import UpdateCmsStatusService from '../../services/cms/updateCmsStatus.service'

/**
 * Cms Controller for handling all the request of /cms path
 *
 * @export
 * @class CmsController
 */
export default class CmsController {
  /**
   * Controller method to handle the request for /create-cms path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CmsController
   */
  static async createCms (req, res, next) {
    try {
      const { result, successful, errors } = await CreateCmsService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-cms path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CmsController
   */
  static async updateCms (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCmsService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /all-cms path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CmsController
   */
  static async getAllCms (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllCmsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /cms-details path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CmsController
   */
  static async getCmsDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetCmsDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-cms-status path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CmsController
   */
  static async updateCmsStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCmsStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
