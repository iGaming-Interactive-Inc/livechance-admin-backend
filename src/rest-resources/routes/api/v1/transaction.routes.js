import express from 'express'
import TransactionController from '../../../controllers/transaction.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const transactionRoutes = express.Router()

// const getAllTransactionsSchema = {
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         count: { type: 'number' },
//         rows: {
//           type: 'array',
//           items: { $ref: '/transaction.json#' }
//         }
//       }
//     }
//   }
// }

transactionRoutes
  .route('/list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    TransactionController.getAllTransactions,
    responseValidationMiddleware()
  )
transactionRoutes
  .route('/download-transactions')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    TransactionController.downloadTransactions,
    responseValidationMiddleware()
  )
transactionRoutes
  .route('/payment-transaction')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    TransactionController.getAllPaymentTransactions,
    responseValidationMiddleware()
  )

transactionRoutes
  .route('/atomic-roulette/user')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    TransactionController.getAllUserAtomicRouletteTransactions,
    responseValidationMiddleware()
  )

export default transactionRoutes
