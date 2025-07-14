import express from 'express'
import CurrencyController from '../../../controllers/currency.controller'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const currencyRoutes = express.Router()

currencyRoutes
  .route('/list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    CurrencyController.getAllCurrencies,
    responseValidationMiddleware()
  )

export default currencyRoutes
