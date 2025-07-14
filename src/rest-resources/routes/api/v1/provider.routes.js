import express from 'express'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import ProviderController from '../../../controllers/providers.controller'

const providerRoutes = express.Router()

providerRoutes
  .route('/update')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    ProviderController.updateProviderCountryService,
    responseValidationMiddleware()
  )

export default providerRoutes
