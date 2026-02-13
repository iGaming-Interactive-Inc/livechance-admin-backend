import { sendResponse } from '../../helpers/response.helpers'
import ChangeUserStatusService from '../../services/users/changeUserStatus.service'
import CreateUserService from '../../services/users/createUser.service'
import DeactivateUserTwoFactorAuthenticationService from '../../services/users/deactivateUserTwoFactorAuthentication.service'
import GetAllUserService from '../../services/users/getAllUser.service'
import GetAllVisitedUserDetailsService from '../../services/users/getAllVisitedUserDetails.service'
import GetLoginLogsService from '../../services/users/getLoginLog.service'
import GetOnlineUserService from '../../services/users/getOnlineUser.service'
import GetUserChatService from '../../services/users/getUserChat.service'
import GetUserDetailService from '../../services/users/getUserDetail.service'
import UpdateUserService from '../../services/users/updateUser.service'
import AddUserGroupService from '../../services/users/addUserGroup.service'
import AddUserCommentService from '../../services/users/addUserComment.service'
import GetAllCommentsService from '../../services/users/getAllUserComment.service'
import ChangeCommentStatusService from '../../services/users/updateUserComment.service'
import CreateUserBonusService from '../../services/users/createUserBonus.service'
import SendCustomEmailService from '../../services/users/sendMail.service'
import GetUserMailService from '../../services/users/getUserMail.service'
import GetAllUserBonusService from '../../services/users/getUsersAllBonus.service'
import ChangeWithdrawStatusService from '../../services/users/updateWithdrawEnable.service'
import UpdateUserWhitelistService from '../../services/users/updateUserWhitelist.service'
import CreateUserAnnouncementService from '../../services/users/createUserAnnouncement.service'
import GetUserAnnouncementService from '../../services/users/getUserAnnouncement.service'
import GetUserWalletSourcesService from '../../services/users/getUserWalletSources.service'

/**
 * User Controller for handling all the request of /users path
 *
 * @export
 * @class UserController
 */
export default class UserController {
  /**
   * Controller method to request list of users for /list path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async getAllUsers (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllUserService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to create user for /create path
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async createUser (req, res, next) {
    try {
      const { result, successful, errors } = await CreateUserService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the update user for /update path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async updateUser (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateUserService.execute({ ...req.body, ...req.query }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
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
   * @memberof UserController
   */
  static async changeUserStatus (req, res, next) {
    try {
      const { result, successful, errors } = await ChangeUserStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to fetch user details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async getUserDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetUserDetailService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to fetch user details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async deactivateTwoFactorAuth (req, res, next) {
    try {
      const { result, successful, errors } = await DeactivateUserTwoFactorAuthenticationService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getLoginLog (req, res, next) {
    try {
      const { result, successful, errors } = await GetLoginLogsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getOnlineUserDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetOnlineUserService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getVisitedUserDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllVisitedUserDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getUserChat (req, res, next) {
    try {
      const { result, successful, errors } = await GetUserChatService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /add-user to a group path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async addUserGroup (req, res, next) {
    try {
      const { result, successful, errors } = await AddUserGroupService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /add-user to a group path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async addUserComments (req, res, next) {
    try {
      const { result, successful, errors } = await AddUserCommentService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /add-user to a group path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async getAllComments (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllCommentsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /add-user to a group path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async changeUserCommentStatus (req, res, next) {
    try {
      const { result, successful, errors } = await ChangeCommentStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to create user bonus for /create path
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async createUserBonus (req, res, next) {
    try {
      const { result, successful, errors } = await CreateUserBonusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async sendCustomMail (req, res, next) {
    try {
      const { result, successful, errors } = await SendCustomEmailService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getUserMail (req, res, next) {
    try {
      const { result, successful, errors } = await GetUserMailService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getUserAllBonus (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllUserBonusService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /withdraw blockage
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async changeUserWithdrawStatus (req, res, next) {
    try {
      const { result, successful, errors } = await ChangeWithdrawStatusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to update user whitelist status
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async changeUserWhitelistStatus (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateUserWhitelistService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /user announcement
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async createUserAnnouncement (req, res, next) {
    try {
      const { result, successful, errors } = await CreateUserAnnouncementService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to handle the request for /user announcement
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async getUserAnnouncement (req, res, next) {
    try {
      const { result, successful, errors } = await GetUserAnnouncementService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to get user's wallet sources (bonus playthrough tracking)
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof UserController
   */
  static async getUserWalletSources (req, res, next) {
    try {
      const { result, successful, errors } = await GetUserWalletSourcesService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
