import express from 'express'
import WithdrawRequestController from '../../../controllers/withdrawRequest.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const withdrawRequestRoutes = express.Router()

withdrawRequestRoutes
  .route('/approved')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    WithdrawRequestController.approvedWithdrawRequest,
    responseValidationMiddleware()
  )

withdrawRequestRoutes
  .route('/rejected')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    WithdrawRequestController.rejectedWithdrawRequest,
    responseValidationMiddleware()
  )

withdrawRequestRoutes
  .route('/all-withdraw-requests')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    WithdrawRequestController.getAllWithdrawRequests,
    responseValidationMiddleware()
  )
export default withdrawRequestRoutes
