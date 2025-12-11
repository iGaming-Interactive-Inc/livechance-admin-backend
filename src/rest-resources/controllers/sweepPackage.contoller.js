import { sendResponse } from '../../helpers/response.helpers'
import CreateSweepPackageService from '../../services/sweepPackage/createSweepPackage.service'
import GetAllSweepPackagesService from '../../services/sweepPackage/getAllSweepPackage.service'
import UpdateSweepPackageService from '../../services/sweepPackage/updateSweepPackage.service'
/**
 * Admin Controller for handling all the request of /admin path
 *
 * @export
 * @class AdminController
 */
export default class sweepPackageController {
  /**
   * Controller method to create admin for /create path
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof MonitorController
   */
  static async createSweepPackage (req, res, next) {
    try {
      const { result, successful, errors } = await CreateSweepPackageService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getAllSweepPackages (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllSweepPackagesService.execute(
        req.query,
        req.context
      )
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async updateSweepPackage (req, res, next) {
    console.log('✌️req --->', req)
    try {
      const { result, successful, errors } = await UpdateSweepPackageService.execute(req.body, req.context)

      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
