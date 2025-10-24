import { sendResponse } from '../../helpers/response.helpers'
import CreateDepositBonusService from '../../services/bonus/createDepositBonus.service'
import CreateFreeSpinsService from '../../services/bonus/createFreespinsBonus.service'
import CreateOtherBonusService from '../../services/bonus/createOtherBonus.service'
import CreateRegistrationBonusService from '../../services/bonus/createRegistrationBonus.service'
import DeleteBonusService from '../../services/bonus/deleteBonus.service'
import GetAllDepositBonusService from '../../services/bonus/getAllDepositBonus.service'
import GetAllFreespinsBonusService from '../../services/bonus/getAllFreespinsBonus.service'
import GetAllRegistrationBonusService from '../../services/bonus/getAllRegistrationBonus.service'
import GetAllRewardsService from '../../services/bonus/getAllRewards.service'
import BonusDetailsService from '../../services/bonus/getBonusDetails.service'
import UpdateBonusStatusService from '../../services/bonus/updateBonusStatus.service'
import UpdateDepositBonusService from '../../services/bonus/updateDepositBonus.service'
import UpdateDepositBonusStatusService from '../../services/bonus/updateDepositBonusStatus.service'
import UpdateFreeSpinsService from '../../services/bonus/updateFreespinsBonus.service'
import UpdateOtherBonusService from '../../services/bonus/updateOtherBonus.service'
import UpdateOtherBonusStatusService from '../../services/bonus/updateOtherBonusStatus.service'
import UpdateRegistrationBonusService from '../../services/bonus/updateRegistrationBonus.service'
import UpdateRegistrationBonusStatusService from '../../services/bonus/updateRegistrationBonusStatus.service'
import UpdateRewardsService from '../../services/bonus/updateRewards.service'
import DistributeCashbackBonusService from '../../services/bonus/distributeCashbackBonus.service'
import DistributeFestiveBonusService from '../../services/bonus/distributeFestiveBonus.service'

/**
 * Bonus Controller for handling all the request of /bonus path
 *
 * @export
 * @class BonusController
 */
export default class BonusController {
  /**
* Controller method to handle the request for /list-all-deposit-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async getAllDepositBonuses (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllDepositBonusService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /list-all-registration-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async getAllRegistrationBonuses (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllRegistrationBonusService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /list-all-freespins-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async getAllFreespinsBonuses (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllFreespinsBonusService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /bonus-details path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async getBonusDetails (req, res, next) {
    try {
      const { result, successful, errors } = await BonusDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /delete-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async deleteBonus (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteBonusService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /create-registration-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async createRegistrationBonus (req, res, next) {
    try {
      const { result, successful, errors } = await CreateRegistrationBonusService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /create-depsoit-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async createDepositBonus (req, res, next) {
    try {
      const { result, successful, errors } = await CreateDepositBonusService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-deposit-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateDepositBonus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateDepositBonusService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-registration-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateRegistrationBonus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateRegistrationBonusService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /create-freespins-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async createFreespinsBonus (req, res, next) {
    try {
      const { result, successful, errors } = await CreateFreeSpinsService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-freespins-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateFreespinsBonus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateFreeSpinsService.execute({ ...req.body, imageFile: req.files[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-other-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateOtherBonus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateOtherBonusService.execute({ ...req.body, imageFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /create-other-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async createOtherBonus (req, res, next) {
    try {
      const { result, successful, errors } = await CreateOtherBonusService.execute({ ...req.body, imageFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-registration-bonus-status path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateOtherBonusStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateOtherBonusStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-bonus-status path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateBonusStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateBonusStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-deposit-bonus-status path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateDepositBonusStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateDepositBonusStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-registration-bonus-status path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateRegistrationBonusStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateRegistrationBonusStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /list-all-daily-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async getAllRewards (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllRewardsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to handle the request for /update-bonus path
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async updateRewards (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateRewardsService.execute({ ...req.body, imageFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to distribute cashback bonus to a user
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async distributeCashbackBonus (req, res, next) {
    try {
      const { result, successful, errors } = await DistributeCashbackBonusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
* Controller method to distribute festive/event bonus to a user
*
* @static
* @param {object} req - object contains all the request params sent from the client
* @param {object} res - object contains all the response params sent to the client
* @param {function} next - function to execute next middleware
* @memberof BonusController
*/
  static async distributeFestiveBonus (req, res, next) {
    try {
      const { result, successful, errors } = await DistributeFestiveBonusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
