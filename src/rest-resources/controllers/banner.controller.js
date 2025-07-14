import { sendResponse } from '../../helpers/response.helpers'
import CreateBannerService from '../../services/banners/createBanner.service'
import DeleteBannerService from '../../services/banners/deleteBanner.service'
import GetAllBannersService from '../../services/banners/getAllBanners.service'
import GetBannerDetailsService from '../../services/banners/getBanner.service'
import UpdateBannerService from '../../services/banners/updateBanner.service'

/**
 * Banner Controller for handling all the request of /banners path
 *
 * @export
 * @class BannerController
 */
export default class BannerController {
  /**
   * Controller method to handle the request for /create-banner path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof BannerController
   */
  static async createBanner (req, res, next) {
    try {
      const { result, successful, errors } = await CreateBannerService.execute({ ...req.body, ...req.files }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /banner-details path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof BannerController
   */
  static async getBannerDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetBannerDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /all-banners path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof BannerController
   */
  static async getAllBanners (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllBannersService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /delete-banner path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof BannerController
   */
  static async deleteBanner (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteBannerService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-banner path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof BannerController
   */
  static async updateBanner (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateBannerService.execute({ ...req.body, ...req.files }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
