import express from 'express'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import rgsController from '../../../controllers/rgs.controller'

const router = express.Router()

// GET /api/v1/rgs/build-info
router.get('/build-info', contextMiddleware(), authenticationMiddleWare, rgsController.getBuildInfo)

export default router
