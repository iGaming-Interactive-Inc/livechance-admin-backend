import express from 'express'
import AffiliatesController from '../../../controllers/affiliates.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const affiliatesRoutes = express.Router()

const postCreateAffiliateSchema = {
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        affiliate: { $ref: '/affiliates.json#' }
      },
      required: ['message']
    }
  }
}

// const getAllAffiliatesSchema = {
//   querySchema: {
//     type: 'object',
//     properties: {
//       limit: { type: 'string' },
//       offset: { type: 'string' }
//     }
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         count: { type: 'number' },
//         rows: {
//           type: 'array',
//           items: { $ref: '/affiliates.json#' }
//         }
//       }
//     }
//   }
// }

const getAffiliateDetailsSchema = {
  querySchema: {
    type: 'object',
    properties: {
      affiliateId: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        affiliate: { $ref: '/affiliates.json#' }
      }
    }
  }
}

const deleteAffiliateSchema = {
  paramsSchema: {
    type: 'object',
    properties: {
      affiliateId: { type: 'string' }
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

const putUpdateAffiliateStatusSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      affiliateStatus: { type: 'string' },
      affiliateId: { type: 'string' }
    },
    required: ['affiliateStatus', 'affiliateId']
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

affiliatesRoutes
  .route('/create-affiliate')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.createAffiliate,
    responseValidationMiddleware(postCreateAffiliateSchema)
  )

affiliatesRoutes
  .route('/all-affiliates')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.getAllAffiliates,
    responseValidationMiddleware()
  )

affiliatesRoutes
  .route('/affiliate-details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getAffiliateDetailsSchema),
    authenticationMiddleWare,
    AffiliatesController.getAffiliateDetails,
    responseValidationMiddleware(getAffiliateDetailsSchema)
  )

affiliatesRoutes
  .route('/:affiliateId/delete-affiliate')
  .delete(
    contextMiddleware(true),
    requestValidationMiddleware(deleteAffiliateSchema),
    authenticationMiddleWare,
    AffiliatesController.deleteAffiliate,
    responseValidationMiddleware(deleteAffiliateSchema)
  )

affiliatesRoutes
  .route('/update-affiliateStatus')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(putUpdateAffiliateStatusSchema),
    authenticationMiddleWare,
    AffiliatesController.updateAffiliateStatus,
    responseValidationMiddleware(putUpdateAffiliateStatusSchema)
  )

affiliatesRoutes
  .route('/affiliate-users')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.getAllAffiliateUsers,
    responseValidationMiddleware()
  )

affiliatesRoutes
  .route('/affiliate-stats')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.getAllAffiliateStats,
    responseValidationMiddleware()
  )

affiliatesRoutes
  .route('/update-affiliate-userStatus')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.UpdateAffiliateUserStatusService,
    responseValidationMiddleware()
  )

affiliatesRoutes
  .route('/create-commision-setting')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.createAffiliateCommisionSetting,
    responseValidationMiddleware()
  )

affiliatesRoutes
  .route('/update-commision-setting')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.UpdateAffiliateCommisionSetting,
    responseValidationMiddleware()
  )

affiliatesRoutes
  .route('/all-commision')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.getAllAffiliateCommision,
    responseValidationMiddleware()
  )

affiliatesRoutes
  .route('/commision-settlement')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.setAffiliateCommisionSettlement,
    responseValidationMiddleware()
  )

affiliatesRoutes
  .route('/all-settlement')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AffiliatesController.getAllAffiliateSettlement,
    responseValidationMiddleware()
  )

export default affiliatesRoutes
