import express from 'express'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import St8CasinoController from '../../../controllers/st8Casino.controller'

const st8CasinoRoutes = express.Router()

st8CasinoRoutes
  .route('/get-casino-games')
  .get(
    contextMiddleware(false),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    St8CasinoController.getGames,
    responseValidationMiddleware()
  )

st8CasinoRoutes
  .route('/list-casino-games')
  .get(
    contextMiddleware(false),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    St8CasinoController.listGames,
    responseValidationMiddleware()
  )

st8CasinoRoutes
  .route('/update-casino-game-status')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    St8CasinoController.updateCasinoGameStatus,
    responseValidationMiddleware()
  )

st8CasinoRoutes
  .route('/get-casino-game')
  .get(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    St8CasinoController.getCasinoGame,
    responseValidationMiddleware()
  )

export default st8CasinoRoutes
