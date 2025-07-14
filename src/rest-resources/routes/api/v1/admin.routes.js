import express from 'express'
import AdminController from '../../../controllers/admin.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import { checkPermission } from '../../../middlewares/checkPermission.middleware'

const adminRoutes = express.Router()

const postFirstTime2faAuthenticateTokenSchemas = {
  bodySchema: {
    type: 'object',
    properties: {
      token: { type: 'number' }
    },
    required: ['token']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        adminUser: {
          type: 'object',
          properties: {
            firstName: { $ref: '/adminUser.json#/properties/firstName' },
            lastName: { $ref: '/adminUser.json#/properties/lastName' },
            email: { $ref: '/adminUser.json#/properties/email' }
          }
        },
        message: { type: 'string' }
      },
      required: ['message']
    }
  }
}

const postChangePasswordSchemas = {
  bodySchema: {
    type: 'object',
    properties: {
      oldPassword: { type: 'string' },
      newPassword: {
        type: 'string',
        minLength: 5,
        pattern: '(?=.*[A-Z])'
      }
    },
    required: ['oldPassword', 'newPassword']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' }
      },
      required: ['message']
    }
  }
}

const postSignupSchemas = {
  bodySchema: {
    type: 'object',
    properties: {
      firstName: { type: 'string' },
      lastName: { type: 'string' },
      userName: { type: 'string' },
      adminRoleId: { type: 'string' },
      email: { type: 'string' },
      password: {
        type: 'string',
        pattern: '(?=.*[A-Z])',
        minLength: 5
      },
      phone: { type: 'string' },
      active: { type: 'boolean' }
    },
    required: ['email', 'password']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        newAdmin: {
          type: 'object',
          properties: {
            id: { $ref: '/adminUser.json#/properties/id' },
            firstName: { $ref: '/adminUser.json#/properties/firstName' },
            lastName: { $ref: '/adminUser.json#/properties/lastName' },
            userName: { $ref: '/adminUser.json#/properties/userName' }
          }
        }
      }
    }
  }
}

const postForgotPasswordSchemas = {
  bodySchema: {
    type: 'object',
    properties: {
      email: { type: 'string' }
    },
    required: ['email']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' }
      },
      required: ['message']
    }
  }
}

const postGenerateSecretCodeSchemas = {
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        dataURL: { type: 'string' }
      },
      required: ['dataURL']
    }
  }
}

const getAdminDetailsSchemas = {
  querySchema: {
    type: 'object',
    properties: {
      adminId: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      $ref: '/adminUser.json#'
    }
  }
}

const putChangeAdminStatusSchemas = {
  bodySchema: {
    type: 'object',
    properties: {
      adminStatus: { type: 'boolean' },
      adminId: { type: 'string' }
    },
    required: ['adminId', 'adminStatus']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        adminStatus: { $ref: '/adminUser.json#/properties/active' },
        message: { type: 'string' }
      }
    }
  }
}

const getAllAdminUsersSchemas = {
  querySchema: {
    type: 'object',
    properties: {
      limit: { type: 'string' },
      offset: { type: 'string' },
      email: { type: ['string', 'null'] },
      status: { type: 'string' }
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
              id: { $ref: '/adminUser.json#/properties/id' },
              email: { $ref: '/adminUser.json#/properties/email' },
              firstName: { $ref: '/adminUser.json#/properties/firstName' },
              lastName: { $ref: '/adminUser.json#/properties/lastName' },
              twoFactorEnabled: { $ref: '/adminUser.json#/properties/twoFactorEnabled' },
              userName: { type: 'string' },
              phone: { type: ['string', 'null'] },
              createdAt: { $ref: '/adminUser.json#/properties/createdAt' },
              updatedAt: { $ref: '/adminUser.json#/properties/updatedAt' },
              loginTime: { $ref: '/adminUser.json#/properties/loginTime' },
              active: { $ref: '/adminUser.json#/properties/active' },
              role: { type: 'object' }
            }
          }
        }
      }
    }
  }
}

const putUpdateAdminSchemas = {
  bodySchema: {
    type: 'object',
    properties: {
      id: { type: 'string' },
      firstName: { type: 'string' },
      lastName: { type: 'string' },
      userName: { type: 'string' },
      phone: { type: 'string' },
      active: { type: 'boolean' },
      permission: { type: 'object' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' }
      }
    }
  }
}

const postResetPasswordSchemas = {
  bodySchema: {
    type: 'object',
    properties: {
      adminId: {
        type: 'string'
      },
      token: {
        type: 'string'
      },
      password: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        email: { $ref: '/adminUser.json#/properties/email' },
        message: { type: 'string' }
      }
    }
  }
}
adminRoutes
  .route('/create')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postSignupSchemas),
    authenticationMiddleWare,
    checkPermission,
    AdminController.createAdminUser,
    responseValidationMiddleware(postSignupSchemas)
  )
adminRoutes
  .route('/list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getAllAdminUsersSchemas),
    authenticationMiddleWare,
    checkPermission,
    AdminController.getAllAdminUsers,
    responseValidationMiddleware(getAllAdminUsersSchemas)
  )
adminRoutes
  .route('/details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getAdminDetailsSchemas),
    authenticationMiddleWare,
    checkPermission,
    AdminController.getAdminDetails,
    responseValidationMiddleware(getAdminDetailsSchemas)
  )
adminRoutes
  .route('/update')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(putUpdateAdminSchemas),
    authenticationMiddleWare,
    checkPermission,
    AdminController.updateAdmin,
    responseValidationMiddleware(putUpdateAdminSchemas)
  )
adminRoutes
  .route('/update-status')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(putChangeAdminStatusSchemas),
    authenticationMiddleWare,
    checkPermission,
    AdminController.changeAdminStatus,
    responseValidationMiddleware(putChangeAdminStatusSchemas)
  )
adminRoutes
  .route('/forgot-password')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postForgotPasswordSchemas),
    AdminController.forgotPassword,
    responseValidationMiddleware(postForgotPasswordSchemas)
  )
adminRoutes
  .route('/change-password')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postChangePasswordSchemas),
    authenticationMiddleWare,
    AdminController.changePassword,
    responseValidationMiddleware(postChangePasswordSchemas)
  )
adminRoutes
  .route('/reset-password')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postResetPasswordSchemas),
    AdminController.resetPassword,
    responseValidationMiddleware(postResetPasswordSchemas)
  )
adminRoutes
  .route('/generate-secret-code')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdminController.generateSecretCode,
    responseValidationMiddleware(postGenerateSecretCodeSchemas)
  )
adminRoutes
  .route('/firstTime-2fa-authenticate-token')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postFirstTime2faAuthenticateTokenSchemas),
    authenticationMiddleWare,
    AdminController.authenticateTokenFirstTime,
    responseValidationMiddleware(postFirstTime2faAuthenticateTokenSchemas)
  )
adminRoutes
  .route('/deactivate-2fa')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdminController.deactivateTwoFactorAuth,
    responseValidationMiddleware()
  )
adminRoutes
  .route('/create-role')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    AdminController.createAdminRole,
    responseValidationMiddleware()
  )
adminRoutes
  .route('/roles')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    AdminController.getAllRoles,
    responseValidationMiddleware()
  )
adminRoutes
  .route('/update-role')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    AdminController.updateAdminRole,
    responseValidationMiddleware()
  )
adminRoutes
  .route('/permissions')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdminController.getPermissions,
    responseValidationMiddleware()
  )
adminRoutes
  .route('/login-logs')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    AdminController.getAdminLoginLog,
    responseValidationMiddleware()
  )
adminRoutes
  .route('/role-details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdminController.getAdminRoleDetails,
    responseValidationMiddleware()
  )
adminRoutes
  .route('/updateSystemSetting')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdminController.updateSystemSettings,
    responseValidationMiddleware()
  )
adminRoutes
  .route('/is-server-up')
  .get(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdminController.isServerUp,
    responseValidationMiddleware()
  )
export default adminRoutes
