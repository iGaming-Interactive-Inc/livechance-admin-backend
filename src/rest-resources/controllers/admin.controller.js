import { sendResponse } from '../../helpers/response.helpers'
import UpdateAdminService from '../../services/admins/updateAdminUser.service'
import GetAdminDetailsService from '../../services/admins/getAdminDetails.service'
import ForgotPasswordService from '../../services/admins/forgotPassword.service'
import ResetPasswordService from '../../services/admins/resetPassword.service'
import ChangePasswordService from '../../services/admins/changePassword.service'
import GenerateSecretCodeService from '../../services/admins/generateSecretCode.service'
import AuthenticateTokenFirstTimeService from '../../services/admins/authenticateTokenFirstTime.service'
import DeactivateTwoFactorAuthenticationService from '../../services/admins/deactivateTwoFactorAuthentication.service'
import CreateAdminUserService from '../../services/admins/createAdminUser.service'
import GetAllAdminUserService from '../../services/admins/getAllAdminUsers.service'
import ChangeAdminStatusService from '../../services/admins/changeAdminStatus.service'
import CreateAdminRoleService from '../../services/admins/createAdminRole.service'
import GetAdminRoleService from '../../services/admins/getAdminRoles.service'
import UpdateAdminRoleService from '../../services/admins/updateAdminRole.service'
import GetAllPermissionsService from '../../services/admins/getAllPermissions.service'
import GetAdminLoginLogsService from '../../services/admins/getAdminLoginLog.service'
import GetAdminRoleDetailService from '../../services/admins/getAdminRolesDetails'
import updateSystemSettingService from '../../services/admins/updateSystemSetting.service'
import isServerUp from '../../services/admins/isServerup.service'

/**
 * Admin Controller for handling all the request of /admin path
 *
 * @export
 * @class AdminController
 */
export default class AdminController {
  /**
   * Controller method to create admin for /create path
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async createAdminUser (req, res, next) {
    try {
      const { result, successful, errors } = await CreateAdminUserService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to update Admin details
   *
   * @static
   * @param {object} req - object contains all the data need to update sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async updateAdmin (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateAdminService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to update systemSettings
   *
   * @static
   * @param {object} req - object contains all the data need to update sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async updateSystemSettings (req, res, next) {
    try {
      const { result, successful, errors } = await updateSystemSettingService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to fetch all admin details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async getAdminDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetAdminDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to request list of all admins for /list path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async getAllAdminUsers (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllAdminUserService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to set new password by requesting new reset password link
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async forgotPassword (req, res, next) {
    try {
      const { result, successful, errors } =
        await ForgotPasswordService.execute(req.body, req.context)
      sendResponse(
        { req, res, next },
        { result, successful, serviceErrors: errors }
      )
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to update admin password
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async changePassword (req, res, next) {
    try {
      const { result, successful, errors } =
        await ChangePasswordService.execute(req.body, req.context)
      sendResponse(
        { req, res, next },
        { result, successful, serviceErrors: errors }
      )
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to change password via reset password token
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async resetPassword (req, res, next) {
    try {
      const { result, successful, errors } = await ResetPasswordService.execute(
        req.body,
        req.context
      )
      sendResponse(
        { req, res, next },
        { result, successful, serviceErrors: errors }
      )
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /update-status path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async changeAdminStatus (req, res, next) {
    try {
      const { result, successful, errors } = await ChangeAdminStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
  * Let's the admin generate secret code and qr code for 2 factor authentication
  * @static
  * @param {object} req - object contains all the request params sent from the client
  * @param {object} res - object contains all the response params sent to the client
  * @param {function} next - function to execute next middleware
  * @memberof AdminController
 */
  static async generateSecretCode (req, res, next) {
    try {
      const { result, successful, errors } = await GenerateSecretCodeService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
  * Let's the admin user to authenticate token for the first time when user enable the 2 factor authentication
  * @static
  * @param {object} req - object contains all the request params sent from the client
  * @param {object} res - object contains all the response params sent to the client
  * @param {function} next - function to execute next middleware
  * @memberof AdminController
 */
  static async authenticateTokenFirstTime (req, res, next) {
    try {
      const { result, successful, errors } = await AuthenticateTokenFirstTimeService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
  * Controller method to disable 2 factor authentication for admin login
  * @static
  * @pstatic async createAdminUser (req, res, next) {
    try {
      const { result, successful, errors } = await CreateAdminUserService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }aram {object} req - object contains all the request params sent from the client
  * @param {object} res - object contains all the response params sent to the client
  * @param {function} next - function to execute next middleware
  * @memberof AdminController
 */
  static async deactivateTwoFactorAuth (req, res, next) {
    try {
      const { result, successful, errors } = await DeactivateTwoFactorAuthenticationService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to create new admin roles
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async createAdminRole (req, res, next) {
    try {
      const { result, successful, errors } = await CreateAdminRoleService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to request list of all roles
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async getAllRoles (req, res, next) {
    try {
      const { result, successful, errors } = await GetAdminRoleService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to update Admin Role
   *
   * @static
   * @param {object} req - object contains all the data need to update sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async updateAdminRole (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateAdminRoleService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to get all permissions
   *
   * @static
   * @param {object} req - object contains all the data need to update sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async getPermissions (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllPermissionsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to get Admin login log
   *
   * @static
   * @param {object} req - object contains all the data need to update sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async getAdminLoginLog (req, res, next) {
    try {
      const { result, successful, errors } = await GetAdminLoginLogsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to fetch a admin role details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */
  static async getAdminRoleDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetAdminRoleDetailService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
  /**
   * Controller method to fetch a admin role details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AdminController
   */

  static async isServerUp (req, res, next) {
    try {
      const { result, successful, errors } = await isServerUp.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
