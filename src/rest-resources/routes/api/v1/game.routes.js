import express from 'express'
import GameController from '../../../controllers/game.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const gameRoutes = express.Router()

const restartAtomicRouletteSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      hostId: { type: 'string' }
    },
    required: ['hostId']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        success: { type: 'string' }
      },
      required: ['success']
    }
  }
}

gameRoutes
  .route('/update-game-setting')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    GameController.updateGameSetting,
    responseValidationMiddleware()
  )

gameRoutes
  .route('/all-game-settings')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    GameController.getAllGameSettings,
    responseValidationMiddleware()
  )

gameRoutes
  .route('/game-setting-details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    GameController.getGameSettingDetails,
    responseValidationMiddleware()
  )

gameRoutes
  .route('/list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    GameController.getGameList,
    responseValidationMiddleware()
  )

gameRoutes
  .route('/restart-atomic-roulette')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(restartAtomicRouletteSchema),
    GameController.restartAtomicRoulette,
    responseValidationMiddleware(restartAtomicRouletteSchema)
  )
export default gameRoutes
