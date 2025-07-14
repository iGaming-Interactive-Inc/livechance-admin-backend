import express from 'express'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import CryptoPayWithdrawRequestController from '../../../controllers/cryptopayWithdrawRequest.controller'

const cryptoPayWithdrawRequestRoutes = express.Router()

cryptoPayWithdrawRequestRoutes
  .route('/approved')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CryptoPayWithdrawRequestController.approvedWithdrawRequest,
    responseValidationMiddleware()
  )

cryptoPayWithdrawRequestRoutes
  .route('/rejected')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CryptoPayWithdrawRequestController.rejectedWithdrawRequest,
    responseValidationMiddleware()
  )

// withdrawRequestRoutes
//   .route('/all-withdraw-requests')
//   .get(
//     contextMiddleware(),
//     requestValidationMiddleware(),
//     authenticationMiddleWare,
//     WithdrawRequestController.getAllWithdrawRequests,
//     responseValidationMiddleware()
//   )
export default cryptoPayWithdrawRequestRoutes
