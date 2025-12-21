import express from 'express'
import ModerationController from '../../../controllers/moderation.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const router = express.Router()

/**
 * Start Moderation
 * POST /api/v1/moderation/start
 * Protected: Requires JWT authentication
 */
router.post(
  '/start',
  authenticationMiddleWare,
  requestValidationMiddleware('/moderation/start'),
  ModerationController.startModeration,
  responseValidationMiddleware('/moderation/start')
)

/**
 * Stop Moderation
 * POST /api/v1/moderation/stop
 * Protected: Requires JWT authentication
 */
router.post(
  '/stop',
  authenticationMiddleWare,
  requestValidationMiddleware('/moderation/stop'),
  ModerationController.stopModeration,
  responseValidationMiddleware('/moderation/stop')
)

/**
 * Get Moderation Tasks
 * GET /api/v1/moderation/tasks
 * Protected: Requires JWT authentication
 * Query params: status, limit, offset
 */
router.get(
  '/tasks', 
  authenticationMiddleWare, 
  ModerationController.getTasks
)

/**
 * Get Moderation Results
 * GET /api/v1/moderation/results
 * Protected: Requires JWT authentication
 * Query params: riskLevel, resultType, limit, offset
 */
router.get(
  '/results',
   authenticationMiddleWare, 
   ModerationController.getResults
  )

export default router
