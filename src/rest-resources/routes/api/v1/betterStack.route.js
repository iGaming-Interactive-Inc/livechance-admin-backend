import express from 'express'
import BetterStackController from '../../../controllers/betterStack.controller'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const betterStackRoutes = express.Router()

betterStackRoutes
  .route('/createMonitor')
  .post(
    contextMiddleware(),
    requestValidationMiddleware(),
    BetterStackController.createMonitor,
    responseValidationMiddleware()
  )
betterStackRoutes
  .route('/list-all-existing-monitor')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    BetterStackController.getAllExistingMonitor,
    responseValidationMiddleware()
  )
betterStackRoutes
  .route('/get-a-single-monitor')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    BetterStackController.getSingleMonitor,
    responseValidationMiddleware()
  )
betterStackRoutes
  .route('/delete-monitor')
  .delete(
    contextMiddleware(),
    requestValidationMiddleware(),
    BetterStackController.deleteMonitor,
    responseValidationMiddleware()
  )
export default betterStackRoutes
