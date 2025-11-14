import express from 'express'
import CrmController from '../../../controllers/crm.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const crmRoutes = express.Router()

const postCreateCrmSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      category: { type: 'string' },
      subject: { type: 'string' },
      content: { type: 'string' },
      scheduledAt: { type: 'string' }
    },
    required: ['category', 'subject', 'content']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        crm: { $ref: '/crm.json#' }
      },
      required: ['message']
    }
  }
}

const putUpdateCrmSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      id: { type: 'string' },
      category: { type: 'string' },
      subject: { type: 'string' },
      content: { type: 'string' },
      scheduledAt: { type: 'string' }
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

const getAllCrmSchema = {
  querySchema: {
    type: 'object',
    properties: {
      limit: { type: 'string' },
      offset: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        count: { type: 'number' },
        rows: {
          type: 'array',
          items: { $ref: '/crm.json#' }
        }
      }
    }
  }
}

const getCrmDetailsSchema = {
  querySchema: {
    type: 'object',
    properties: {
      crmId: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        crm: { $ref: '/crm.json#' }
      }
    }
  }
}

const postCheckCrmPreviewSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      email: { type: 'string' },
      subject: { type: 'string' },
      content: { type: 'string' },
      testData: { type: 'object' }
    },
    required: ['email', 'subject', 'content']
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

crmRoutes
  .route('/create-crm')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postCreateCrmSchema),
    authenticationMiddleWare,
    CrmController.createCrm,
    responseValidationMiddleware(postCreateCrmSchema)
  )

crmRoutes
  .route('/update-crm')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(putUpdateCrmSchema),
    authenticationMiddleWare,
    CrmController.updateCrm,
    responseValidationMiddleware(putUpdateCrmSchema)
  )

crmRoutes
  .route('/all-crm')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getAllCrmSchema),
    authenticationMiddleWare,
    CrmController.getAllCrm,
    responseValidationMiddleware(getAllCrmSchema)
  )

crmRoutes
  .route('/crm-details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getCrmDetailsSchema),
    authenticationMiddleWare,
    CrmController.getCrmDetails,
    responseValidationMiddleware(getCrmDetailsSchema)
  )

crmRoutes
  .route('/check-crm-preview')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postCheckCrmPreviewSchema),
    authenticationMiddleWare,
    CrmController.sendMailForPreview,
    responseValidationMiddleware(postCheckCrmPreviewSchema)
  )

crmRoutes
  .route('/schedule-mail')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.scheduleMail,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/players')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.playerRegistration,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/transactions')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.playerTransaction,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/login')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.login,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/casino-game-activity')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.casinoGameActivity,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/wallets')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.wallets,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/contacts')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.contacts,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/bonus-list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.bonusList,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/bonus-assignment')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CrmController.bonusAssignment,
    responseValidationMiddleware()
  )

crmRoutes
  .route('/login-intarget')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    // authenticationMiddleWare,
    CrmController.loginIntarget,
    responseValidationMiddleware()
  )

export default crmRoutes
