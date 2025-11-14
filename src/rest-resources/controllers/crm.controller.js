import { sendResponse } from '../../helpers/response.helpers'
import CreateCrmService from '../../services/crm/createCrm.service'
import GetAllCrmService from '../../services/crm/getAllCrm.service'
import GetCrmDetailsService from '../../services/crm/getCrm.service'
import CasinoGameActivityService from '../../services/crm/inTargetCasinoGameActivity.service'
import ContactService from '../../services/crm/inTargetContacts.service'
import LoginService from '../../services/crm/inTargetLogin.service'
import PlayerRegistrationService from '../../services/crm/inTargetPlayerRegistration.service'
import PlayerTransactionService from '../../services/crm/inTargetTransaction.service'
import WalletService from '../../services/crm/inTargetWallet.service'
import ScheduleMailService from '../../services/crm/scheduleMail.service'
import SendEmailForPreviewService from '../../services/crm/sendEmailForPreview.service'
import UpdateCrmService from '../../services/crm/updateCrm.service'
import BonusService from '../../services/crm/inTargetBonus.service'
import BonusAssignmentService from '../../services/crm/inTargetBonusAssignment.service'
import LoginIntargetService from '../../services/crm/loginIntarget.service'
/**
 * Crm Controller for handling all the request of /crm path
 *
 * @export
 * @class CrmController
 */
export default class CrmController {
  /**
   * Controller method to handle the request for /create-crm path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CrmController
   */
  static async createCrm (req, res, next) {
    try {
      const { result, successful, errors } = await CreateCrmService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-crm path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CrmController
   */
  static async updateCrm (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateCrmService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /all-crm path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CrmController
   */
  static async getAllCrm (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllCrmService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /crm-details path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof CrmController
   */
  static async getCrmDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetCrmDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
  * Controller method to handle the request for /check-crm-preview
  *
  * @static
  * @param {object} req - object contains all the request params sent from the client
  * @param {object} res - object contains all the response params sent to the client
  * @param {function} next - function to execute next middleware
  * @memberof CmsController
  */
  static async sendMailForPreview (req, res, next) {
    try {
      const { result, successful, errors } = await SendEmailForPreviewService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async scheduleMail (req, res, next) {
    try {
      const { result, successful, errors } = await ScheduleMailService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async playerRegistration (req, res, next) {
    try {
      const { result, successful, errors } = await PlayerRegistrationService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async playerTransaction (req, res, next) {
    try {
      const { result, successful, errors } = await PlayerTransactionService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async login (req, res, next) {
    try {
      const { result, successful, errors } = await LoginService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async casinoGameActivity (req, res, next) {
    try {
      const { result, successful, errors } = await CasinoGameActivityService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async wallets (req, res, next) {
    try {
      const { result, successful, errors } = await WalletService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async contacts (req, res, next) {
    try {
      const { result, successful, errors } = await ContactService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async bonusList (req, res, next) {
    try {
      const { result, successful, errors } = await BonusService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

    /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async bonusAssignment (req, res, next) {
    try {
      const { result, successful, errors } = await BonusAssignmentService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

      /**
    * Controller method to handle the request for /schedule-mail
    *
    * @static
    * @param {object} req - object contains all the request params sent from the client
    * @param {object} res - object contains all the response params sent to the client
    * @param {function} next - function to execute next middleware
    * @memberof CmsController
    */
  static async loginIntarget (req, res, next) {
    try {
      const { result, successful, errors } = await LoginIntargetService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
