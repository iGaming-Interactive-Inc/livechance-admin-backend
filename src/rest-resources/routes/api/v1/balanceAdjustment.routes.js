import express from 'express'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import BalanceAdjustmentController from '../../../controllers/balanceAdjustment.controller'

const balanceAdjustmentRoutes = express.Router()

/**
 * @example
 *
 * httpMethodName + routeName + Schemas in camel case
 * suppose get method and hello route then
 * getHelloSchemas
 *
 * suppose post method and hello-world route then
 * postHelloWorldSchemas
 */

balanceAdjustmentRoutes
  .route('/credit-balance-adjustment')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    BalanceAdjustmentController.CreditBalanceAdjustment,
    responseValidationMiddleware()
  )

balanceAdjustmentRoutes
  .route('/debit-balance-adjustment')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    BalanceAdjustmentController.DebitBalanceAdjustment,
    responseValidationMiddleware()
  )

export default balanceAdjustmentRoutes
