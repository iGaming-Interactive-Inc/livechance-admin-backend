import { sendResponse } from '../../helpers/response.helpers'
import CreateAssetService from '../../services/assets/createAsset.service'
import DeleteAssetService from '../../services/assets/deleteAsset.service'
import GetAllAssetsService from '../../services/assets/getAllAssets.service'
import GetAssetDetailsService from '../../services/assets/getAsset.service'

/**
 * Asset Controller for handling all the request of /assets path
 *
 * @export
 * @class AssetController
 */
export default class AssetController {
  /**
     * Controller method to handle the request for /create-asset path
     *
     * @static
     * @param {object} req - object contains all the request params sent from the client
     * @param {object} res - object contains all the response params sent to the client
     * @param {function} next - function to execute next middleware
     * @memberof AssetController
     */
  static async createAsset (req, res, next) {
    try {
      const { result, successful, errors } = await CreateAssetService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
     * Controller method to handle the request for /delete-asset path
     *
     * @static
     * @param {object} req - object contains all the request params sent from the client
     * @param {object} res - object contains all the response params sent to the client
     * @param {function} next - function to execute next middleware
     * @memberof AssetController
     */
  static async deleteAsset (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteAssetService.execute(req.params, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /all-asset path
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof AssetController
    */
  static async getAllAssets (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllAssetsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /all-asset path
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof AssetController
    */
  static async getAssetDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetAssetDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
