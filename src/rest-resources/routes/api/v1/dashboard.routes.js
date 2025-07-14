import express from 'express'
import contextMiddleware from '../../../middlewares/context.middleware'
import DashboardController from '../../../controllers/dashboard.controller'
import { checkPermission } from '../../../middlewares/checkPermission.middleware'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const dashboardRoutes = express.Router()

dashboardRoutes.route('/transactions')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    DashboardController.getTransactions,
    responseValidationMiddleware()
  )

dashboardRoutes.route('/placed-bets')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    DashboardController.getPlacedBets,
    responseValidationMiddleware()
  )

dashboardRoutes.route('/registered-user')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    DashboardController.getRegisteredUserCount,
    responseValidationMiddleware()
  )

dashboardRoutes.route('/loggedin-user')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    DashboardController.getLoggedInUserCount,
    responseValidationMiddleware()
  )

dashboardRoutes.route('/player-report')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    DashboardController.getPlayerReport,
    responseValidationMiddleware()
  )

dashboardRoutes.route('/financial-report')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    DashboardController.getFinancialReport,
    responseValidationMiddleware()
  )

dashboardRoutes.route('/pnl-report')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    checkPermission,
    DashboardController.getProfitAndLossReport,
    responseValidationMiddleware()
  )

export default dashboardRoutes
