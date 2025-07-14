import express from 'express'
import multer from 'multer'
import AdSponsorController from '../../../controllers/adSponsor.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const upload = multer()
const adSponsorRoutes = express.Router()

adSponsorRoutes
  .route('/list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdSponsorController.getAllAdSponsors,
    responseValidationMiddleware()
  )
adSponsorRoutes
  .route('/details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdSponsorController.getAdSponsorDetails,
    responseValidationMiddleware()
  )
adSponsorRoutes
  .route('/create')
  .post(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdSponsorController.createAdSponsor,
    responseValidationMiddleware()
  )
adSponsorRoutes
  .route('/update')
  .put(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdSponsorController.editAdSponsor,
    responseValidationMiddleware()
  )
adSponsorRoutes
  .route('/remove')
  .delete(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdSponsorController.deleteAdSponsor,
    responseValidationMiddleware()
  )
adSponsorRoutes
  .route('/update-status')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AdSponsorController.updateAdSponsorStatus,
    responseValidationMiddleware()
  )

export default adSponsorRoutes
