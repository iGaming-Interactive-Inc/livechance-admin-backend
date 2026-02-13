import express from 'express'
import UserController from '../../../controllers/user.controller'
import contextMiddleware from '../../../middlewares/context.middleware'
import { checkPermission } from '../../../middlewares/checkPermission.middleware'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const usersRoutes = express.Router()

const getUserListSchema = {
  querySchema: {
    type: 'object',
    properties: {
      limit: { type: 'string' },
      offset: { type: 'string' },
      userName: { type: 'string' },
      email: { type: 'string' },
      status: { type: 'string' },
      firstName: { type: 'string' },
      lastName: { type: 'string' },
      fromRegistration: { type: 'string' },
      toRegistration: { type: 'string' }
      // affiliatedBy: { type: 'string' },
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        count: { type: 'number' },
        rows: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { $ref: '/user.json#/properties/id' },
              userName: { $ref: '/user.json#/properties/userName' },
              email: { $ref: '/user.json#/properties/email' },
              firstName: { $ref: '/user.json#/properties/firstName' },
              lastName: { $ref: '/user.json#/properties/lastName' },
              emailVerified: { $ref: '/user.json#/properties/emailVerified' },
              ethereumAddress: {
                $ref: '/user.json#/properties/ethereumAddress'
              },
              sumsubKycStatus: { $ref: '/user.json#/properties/sumsubKycStatus' },
              // applicantId: { $ref: '/user.json#/properties/applicantId' },
              createdAt: { $ref: '/user.json#/properties/createdAt' },
              // lastLogin: { $ref: '/user.json#/properties/lastLogin' },
              active: { $ref: '/user.json#/properties/active' },
              twoFactorEnabled: { $ref: '/user.json#/properties/twoFactorEnabled' },
              whitelisted: { type: 'boolean' },
              isWithdrawEnabled: { type: 'boolean' }
            }
          }
        }
      }
    }
  }
}

// const getUserDetailSchema = {
//   querySchema: {
//     type: 'object',
//     properties: {
//       userId: { type: 'string' }
//     }
//   },
//   responseSchema: {
//     default: { $ref: '/user.json#' }
//   }
// }

const postCreateUserSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      email: { type: 'string' },
      firstName: { type: 'string' },
      lastName: { type: 'string' },
      phone: { type: 'string' },
      emailVerified: { type: 'boolean' },
      password: {
        type: 'string',
        pattern: '(?=.*[A-Z])',
        minLength: 5
      },
      userName: { type: 'string' },
      active: { type: 'boolean' },
      userType: { type: 'string' },
      country: { type: 'string' }
    },
    required: ['email', 'password', 'userName']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        newUser: {
          $ref: '/user.json#'
        },
        message: { type: 'string' }
      }
    }
  }
}

// const putUpdateUserSchemas = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       id: { type: 'string' },
//       email: { type: 'string' },
//       userName: {
//         type: 'string',
//         pattern: '^[a-zA-Z0-9]*$',
//         minLength: 5,
//         maxLength: 50
//       },
//       firstName: {
//         type: 'string'
//       },
//       lastName: {
//         type: 'string'
//       },
//       dateOfBirth: {
//         type: 'string'
//       },
//       signInIp: {
//         type: 'string'
//       },
//       gender: {
//         type: 'string',
//         enum: ['male', 'female', 'other']
//       },
//       locale: {
//         type: 'string',
//         pattern: '^[a-zA-Z]*$',
//         minLength: 2,
//         maxLength: 30
//       },
//       phone: {
//         type: ['string', 'number']
//       },
//       country: {
//         type: 'string'
//       }
//     }
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         id: { $ref: '/user.json#/properties/id' },
//         email: { $ref: '/user.json#/properties/email' },
//         userName: { $ref: '/user.json#/properties/userName' },
//         firstName: { $ref: '/user.json#/properties/firstName' },
//         lastName: { $ref: '/user.json#/properties/lastName' },
//         dateOfBirth: { $ref: '/user.json#/properties/dateOfBirth' },
//         signInIp: { $ref: '/user.json#/properties/signInIp' },
//         gender: { $ref: '/user.json#/properties/gender' },
//         locale: { $ref: '/user.json#/properties/locale' },
//         phone: { $ref: '/user.json#/properties/phone' },
//         country: { $ref: '/user.json#/properties/country' },
//         message: { type: 'string' }
//       },
//       required: ['message']
//     }
//   }
// }

const putChangeUserStatus = {
  bodySchema: {
    type: 'object',
    properties: {
      userStatus: { type: 'boolean' },
      userId: { type: 'string' }
    },
    required: ['userId', 'userStatus']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        userStatus: { $ref: '/user.json#/properties/active' },
        message: { type: 'string' }
      }
    }
  }
}

const putChangeUserWhitelist = {
  bodySchema: {
    type: 'object',
    properties: {
      whitelisted: { type: 'boolean' },
      userId: { type: 'string' }
    },
    required: ['userId', 'whitelisted']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        whitelisted: { type: 'boolean' },
        message: { type: 'string' }
      }
    }
  }
}

usersRoutes
  .route('/list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getUserListSchema),
    authenticationMiddleWare,
    checkPermission,
    UserController.getAllUsers,
    responseValidationMiddleware(getUserListSchema)
  )

usersRoutes
  .route('/details')
  .get(
    contextMiddleware(),
    // requestValidationMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    UserController.getUserDetails,
    responseValidationMiddleware()
    // responseValidationMiddleware()
  )

usersRoutes
  .route('/create')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postCreateUserSchema),
    authenticationMiddleWare,
    checkPermission,
    UserController.createUser,
    responseValidationMiddleware(postCreateUserSchema)
  )

usersRoutes
  .route('/update')
  .put(
    contextMiddleware(true),
    // requestValidationMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    UserController.updateUser,
    // responseValidationMiddleware()
    responseValidationMiddleware()
  )

usersRoutes
  .route('/update-status')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(putChangeUserStatus),
    authenticationMiddleWare,
    checkPermission,
    UserController.changeUserStatus,
    responseValidationMiddleware(putChangeUserStatus)
  )

usersRoutes
  .route('/update-whitelist')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(putChangeUserWhitelist),
    authenticationMiddleWare,
    checkPermission,
    UserController.changeUserWhitelistStatus,
    responseValidationMiddleware(putChangeUserWhitelist)
  )

usersRoutes
  .route('/deactivate-2fa')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    UserController.deactivateTwoFactorAuth,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/login-log')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    UserController.getLoginLog,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/online-users')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    UserController.getOnlineUserDetails,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/list-visited-user-details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.getVisitedUserDetails,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/chat')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.getUserChat,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/add-user-group')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.addUserGroup,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/add-comments')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.addUserComments,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/comments')
  .get(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.getAllComments,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/update-comment')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.changeUserCommentStatus,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/create-user-bonus')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.createUserBonus,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/send-custom-email')
  .post(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.sendCustomMail,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/get-user-email')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.getUserMail,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/get-user-bonus')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.getUserAllBonus,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/update-withdraw-block')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.changeUserWithdrawStatus,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/get-user-announcement')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.getUserAnnouncement,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/create-user-announcement')
  .post(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.createUserAnnouncement,
    responseValidationMiddleware()
  )

usersRoutes
  .route('/wallet-sources')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    UserController.getUserWalletSources,
    responseValidationMiddleware()
  )

export default usersRoutes
