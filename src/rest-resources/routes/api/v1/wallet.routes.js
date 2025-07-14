import express from 'express'
import WalletController from '../../../controllers/wallet.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const walletRoutes = express.Router()

walletRoutes
  .route('/manual-currency-deposit')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    WalletController.manualCurrencyDeposit,
    responseValidationMiddleware()
  )

export default walletRoutes
