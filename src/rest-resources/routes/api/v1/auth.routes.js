import express from 'express'
import AuthController from '../../../controllers/auth.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const authRoutes = express.Router()

const postAdminLoginSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      email: { type: 'string' },
      password: { type: 'string' },
      token: { type: 'number' }
    },
    required: ['email', 'password']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        adminId: { $ref: '/adminUser.json#/properties/id' },
        firstName: { $ref: '/adminUser.json#/properties/firstName' },
        lastName: { $ref: '/adminUser.json#/properties/lastName' },
        accessToken: { type: 'string' },
        role: { type: 'object' },
        message: { type: 'string' }
      }
    }
  }
}

const postAdminLogoutSchema = {
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        adminId: { $ref: '/adminUser.json#/properties/id' },
        message: { type: 'string' }
      }
    }
  }
}

authRoutes.route('/login')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postAdminLoginSchema),
    AuthController.login,
    responseValidationMiddleware(postAdminLoginSchema)
  )
authRoutes.route('/logout')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AuthController.logout,
    responseValidationMiddleware(postAdminLogoutSchema)
  )

export default authRoutes
