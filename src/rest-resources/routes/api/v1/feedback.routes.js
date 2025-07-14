import express from 'express'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import FeedbackController from '../../../controllers/feedback.controller'

const partnerRoutes = express.Router()

partnerRoutes
  .route('/get-feedbacks')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    FeedbackController.getFeedbacksService,
    responseValidationMiddleware()
  )

export default partnerRoutes
