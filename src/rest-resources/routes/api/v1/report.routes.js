import express from 'express'
import ReportController from '../../../controllers/report.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const reportsRoutes = express.Router()

const getCrashGameReportsSchema = {
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        count: { type: 'number' },
        rows: {
          type: 'array',
          items: { $ref: '/crashGameRoundDetail.json#' }
        }
      }
    }
  }
}

reportsRoutes
  .route('/crash-games-report')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    ReportController.getCrashReports,
    responseValidationMiddleware(getCrashGameReportsSchema)
  )

export default reportsRoutes
