import express from 'express'
import sweepPackageController from '../../../controllers/sweepPackage.contoller'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'

const sweepPackageRoutes = express.Router()

const putUpdateSweepPackageSchemas = {
  bodySchema: {
    type: 'object',
    required: ['id'],
    properties: {
      id: { type: ['string', 'number'] },

      goldCoin: { type: ['number', 'string'] },
      sweepCoin: { type: ['number', 'string'] },
      amountInUsd: { type: ['number', 'string'] },

      adminId: { type: ['string', 'number'] },
      description: { type: 'string' },

      status: {
        type: 'string',
        enum: ['active', 'inactive']
      },

      bonusPercentage: { type: ['number', 'string'] },

      imageUrl: { type: 'string' },

      validTill: { type: 'string' }, // date string

      moreDetails: { type: 'object' }, // JSONB

      productId: { type: 'string' }
    }
  },

  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        updatedData: { type: 'object' }
      }
    }
  }
}

sweepPackageRoutes
  .route('/create-sweep')
  .post(
    contextMiddleware(),
    requestValidationMiddleware(),
    sweepPackageController.createSweepPackage,
    responseValidationMiddleware()
  )

// GET ALL SWEEP PACKAGES
sweepPackageRoutes
  .route('/get-all-sweep-packages')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    sweepPackageController.getAllSweepPackages,
    responseValidationMiddleware()
  )

// Updating sweep package route can be added here
sweepPackageRoutes
  .route('/update-sweep-package')
  .put(
    contextMiddleware(),
    requestValidationMiddleware(putUpdateSweepPackageSchemas),
    authenticationMiddleWare,
    sweepPackageController.updateSweepPackage,
    responseValidationMiddleware()
  )

export default sweepPackageRoutes
