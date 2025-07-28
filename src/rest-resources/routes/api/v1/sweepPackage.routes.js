import express from 'express'
import sweepPackageController from '../../../controllers/sweepPackage.contoller'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const sweepPackageRoutes = express.Router()

sweepPackageRoutes
  .route('/create-sweep')
  .post(
    contextMiddleware(),
    requestValidationMiddleware(),
    sweepPackageController.createSweepPackage,
    responseValidationMiddleware()
  )

export default sweepPackageRoutes
