import express from 'express'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import PartnerController from '../../../controllers/partner.controller'

const partnerRoutes = express.Router()

partnerRoutes
  .route('/get-partners')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    PartnerController.getPartnersDetailsService,
    responseValidationMiddleware()
  )

export default partnerRoutes
