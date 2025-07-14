import { sendResponse } from '../../helpers/response.helpers'
import CreateCasinoCategoryService from '../../services/casino/createCasinoCategory.service'
import GetAllCasinoCategoryService from '../../services/casino/getAllCasinoCategory.service'
import GetAllProvidersService from '../../services/casino/getAllCasinoProvider.service'
import GetAllAggregatorsService from '../../services/casino/getCasinoGameAggregator.service'
import UpdateCasinoCategoryService from '../../services/casino/updateCasinoCategory.service'
import UpdateCasinoGamesSortOrderService from '../../services/casino/updateCasinoGamesSortOrder.service'
import UpdateProviderStatusService from '../../services/casino/updateCasinoProviderStatus.service'
import UpdateCategoryReorderService from '../../services/casino/updateCategoryReorder.service'
import UpdateCategoryStatusService from '../../services/casino/updateCategoryStatus.service'
import UpdateProviderSortOrderService from '../../services/casino/updateProviderSortOrder.service'
import UpdateSortOrderService from '../../services/casino/updateSortOrder.service'
import UploadCategoryImagesService from '../../services/casino/uploadCategoryImage.service'
import UploadGameImagesService from '../../services/casino/uploadGameImage.service'
// import GetAllProvidersService from '../../services/casinoGame/getAllCasinoProviders.service'
// import GetAllAggregatorsService from '../../services/casinoGame/getCasinoGameAggregator.service'
// import StoreSmartSoftGamesService from '../../services/casinoGame/storeSmartSoftGames.service'
// import StoreEvolutionGamesService from '../../services/casinoGame/storeEvolutionGames.service'
// import UploadGameImagesService from '../../services/casinoGame/uploadGameImages.service'
// import UpdateCategoryStatusService from '../../services/casinoGame/updateCategoryStatus.service'
// import GetAllCasinoCategoryService from '../../services/casinoGame/getAllCasinoCategory.service'
// import UploadCategoryImagesService from '../../services/casinoGame/uploadCategoryImage.service'
// import CreateCasinoCategoryService from '../../services/casinoGame/createCasinoCategory.service'
// import UpdateCasinoCategoryService from '../../services/casinoGame/updateCasinoCategory.service'
// import UpdateSortOrderService from '../../services/casinoGame/updateSortOrder.service'
// import UpdateProviderSortOrderService from '../../services/casinoGame/updateProviderSortOrder.service'
// import UpdateCategoryReorderService from '../../services/casinoGame/updateCategoryReorder.service'
// import StoreEarCasinoGamesService from '../../services/casinoGame/storeEarCasinoGame.service'
// import UpdateProviderStatusService from '../../services/casinoGame/updateCasinoProviderStatus.service'
// import UpdateCasinoGamesSortOrderService from '../../services/casinoGame/updateCasinoGamesSortOrder.service'

/**
 * Casino Controller for handling all the request of /casino path
 *
 * @export
 * @class CasinoController
 */
export default class CasinoController {
  /**
   * Controller method to handle the request for /upload-image path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async uploadGameImage (req, res, next) {
    try {
      const { result, successful, errors } = await UploadGameImagesService.execute({ ...req.body, imageFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /casino providers listing
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async getAllProviders (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllProvidersService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /casino aggregators listing
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async getAllAggregators (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllAggregatorsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /casino categories listing
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async getAllCategories (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllCasinoCategoryService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /category/update-status categories
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async updateGameCategoryStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCategoryStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /upload-category-image path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async uploadCategoryImage (req, res, next) {
    try {
      const { result, successful, errors } = await UploadCategoryImagesService.execute({ ...req.body, imageFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /create-category path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async createCasinoCategory (req, res, next) {
    try {
      const { result, successful, errors } = await CreateCasinoCategoryService.execute({ ...req.body, imageFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-category path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async updateCasinoCategory (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCasinoCategoryService.execute({ ...req.body, imageFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-category path
   * Controller method to handle the request for /update-isBonusBuy path
   * Controller method to handle the request for /update-category-reorder path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async updateSortOrder (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateSortOrderService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-provider-sort-order
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async updateProviderSortOrder (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateProviderSortOrderService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-category-reorder path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async updateCategoryReorder (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCategoryReorderService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /providers/update-status providers
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async updateCasinoGameProviderStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateProviderStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-casino-games-sort-order
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CasinoController
   */
  static async updateCasinoGamesSortOrder (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCasinoGamesSortOrderService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
