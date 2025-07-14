import { sendResponse } from '../../helpers/response.helpers'
import CreateAffiliateService from '../../services/affiliates/createAffiliate.service'
import CreateAffiliateCommisionSettingService from '../../services/affiliates/createAffiliateCommisionSetting.service'
import DeleteAffiliateService from '../../services/affiliates/deleteAffiliate.service'
import GetAffiliateDetailsService from '../../services/affiliates/getAffiliate.service'
import GetAffiliateCommisionService from '../../services/affiliates/getAffiliateCommisionSetting.service'
import GetAffiliatedUsersService from '../../services/affiliates/getAffiliatedUsers.service'
import GetAffiliateStatsService from '../../services/affiliates/getAffiliateStats.service'
import GetAllAffiliatesService from '../../services/affiliates/getAllAffiliates.service'
import GetAllAffiliatesSettlementService from '../../services/affiliates/getAllAffiliatesSettlement.service'
import SetAffiliateCommisionService from '../../services/affiliates/setAffiliatesSettlement.service'
import UpdateAffiliateCommisionService from '../../services/affiliates/updateAffiliateCommisionSetting.service'
import UpdateAffiliateStatusService from '../../services/affiliates/updateAffiliateStatus.service'
import UpdateAffiliateUserStatusService from '../../services/affiliates/updateAffiliateUserStatus.service'

/**
 * Affiliates Controller for handling all the request of /affiliates path
 *
 * @export
 * @class AffiliatesController
 */
export default class AffiliatesController {
  /**
   * Controller method to handle the request for /create-affiliates path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async createAffiliate (req, res, next) {
    try {
      const { result, successful, errors } = await CreateAffiliateService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /all-affiliates path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async getAllAffiliates (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllAffiliatesService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /affiliate-details path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async getAffiliateDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetAffiliateDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /delete-affiliate path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async deleteAffiliate (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteAffiliateService.execute(req.params, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-affiliateStatus path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async updateAffiliateStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateAffiliateStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /affiliate-users path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof AffiliatesController
 */
  static async getAllAffiliateUsers (req, res, next) {
    try {
      const { result, successful, errors } = await GetAffiliatedUsersService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /affiliate-stats path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof AffiliatesController
 */
  static async getAllAffiliateStats (req, res, next) {
    try {
      const { result, successful, errors } = await GetAffiliateStatsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-user-affiliateStatus path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async UpdateAffiliateUserStatusService (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateAffiliateUserStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /create-affiliates-commision-setting path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async createAffiliateCommisionSetting (req, res, next) {
    try {
      const { result, successful, errors } = await CreateAffiliateCommisionSettingService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-affiliate-commision-setting path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async UpdateAffiliateCommisionSetting (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateAffiliateCommisionService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /affiliate-commision path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof AffiliatesController
 */
  static async getAllAffiliateCommision (req, res, next) {
    try {
      const { result, successful, errors } = await GetAffiliateCommisionService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /set-affiliates-commision-settlement
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AffiliatesController
   */
  static async setAffiliateCommisionSettlement (req, res, next) {
    try {
      const { result, successful, errors } = await SetAffiliateCommisionService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to handle the request for /affiliate-settlement path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof AffiliatesController
 */
  static async getAllAffiliateSettlement (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllAffiliatesSettlementService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
