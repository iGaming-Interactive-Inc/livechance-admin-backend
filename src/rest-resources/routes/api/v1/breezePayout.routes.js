import express from 'express'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import BreezePayoutController from '../../../controllers/breezePayout.controller'

const breezePayoutRoutes = express.Router()

breezePayoutRoutes
  .route('/')
  .get(
    contextMiddleware(false),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    BreezePayoutController.listPayouts,
    responseValidationMiddleware()
  )

breezePayoutRoutes
  .route('/release')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    BreezePayoutController.releasePayout,
    responseValidationMiddleware()
  )

breezePayoutRoutes
  .route('/decline')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    BreezePayoutController.declinePayout,
    responseValidationMiddleware()
  )

export default breezePayoutRoutes
