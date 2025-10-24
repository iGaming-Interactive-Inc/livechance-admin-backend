import express from 'express'
import multer from 'multer'
import BonusController from '../../../controllers/bonus.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const upload = multer()
const bonusRoutes = express.Router()

bonusRoutes
  .route('/deposit-bonus')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.getAllDepositBonuses,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/registration-bonus')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.getAllRegistrationBonuses,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/freespins-bonus')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.getAllFreespinsBonuses,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/bonus-details')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.getBonusDetails,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/create-registration-bonus')
  .post(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.createRegistrationBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/create-deposit-bonus')
  .post(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.createDepositBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/delete-bonus')
  .delete(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.deleteBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-deposit-bonus')
  .put(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateDepositBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-registration-bonus')
  .put(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateRegistrationBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/create-freespins-bonus')
  .post(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.createFreespinsBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-freespins-bonus')
  .put(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateFreespinsBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-other-bonus')
  .put(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateOtherBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-other-bonus-status')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateOtherBonusStatus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/create-other-bonus')
  .post(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.createOtherBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-bonus-status')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateBonusStatus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-deposit-bonus-status')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateDepositBonusStatus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-registration-bonus-status')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateRegistrationBonusStatus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/all-rewards')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.getAllRewards,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/update-rewards')
  .put(
    contextMiddleware(true),
    upload.any(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.updateRewards,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/distribute-cashback')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.distributeCashbackBonus,
    responseValidationMiddleware()
  )

bonusRoutes
  .route('/distribute-festive')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    BonusController.distributeFestiveBonus,
    responseValidationMiddleware()
  )

export default bonusRoutes
