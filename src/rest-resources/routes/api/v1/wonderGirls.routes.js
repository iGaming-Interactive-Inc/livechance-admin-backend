import express from 'express'
import multer from 'multer'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import WonderGirlsController from '../../../controllers/wonderGirls.controller'

const upload = multer()
const wonderGirlsRoutes = express.Router()

const postCreateWonderGirlSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      files: { type: 'array' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' }
      }
    }
  }
}

const getAllWonderGirlsSchema = {
  querySchema: {
    type: 'object',
    properties: {
      limit: { type: 'string' },
      offset: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        count: { type: 'number' },
        rows: {
          type: 'array',
          items: { $ref: '/wonderGirls.json#' }
        }
      }
    }
  }
}

const getWonderGirlDetailsSchema = {
  querySchema: {
    type: 'object',
    properties: {
      wonderGirlId: { type: 'string' }
    },
    required: ['wonderGirlId']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        wonderGirl: { $ref: '/wonderGirls.json#' }
      }
    }
  }
}

const deleteWonderGirlSchema = {
  paramsSchema: {
    type: 'object',
    properties: {
      wonderGirlId: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' }
      }
    }
  }
}

wonderGirlsRoutes
  .route('/create')
  .post(
    contextMiddleware(true),
    upload.array('imageFile'),
    requestValidationMiddleware(postCreateWonderGirlSchema),
    authenticationMiddleWare,
    WonderGirlsController.createWonderGirl,
    responseValidationMiddleware(postCreateWonderGirlSchema)
  )

wonderGirlsRoutes
  .route('/list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getAllWonderGirlsSchema),
    authenticationMiddleWare,
    WonderGirlsController.getAllWonderGirls,
    responseValidationMiddleware(getAllWonderGirlsSchema)
  )

wonderGirlsRoutes
  .route('/details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getWonderGirlDetailsSchema),
    authenticationMiddleWare,
    WonderGirlsController.getWonderGirlDetails,
    responseValidationMiddleware(getWonderGirlDetailsSchema)
  )

wonderGirlsRoutes
  .route('/delete')
  .delete(
    contextMiddleware(true),
    requestValidationMiddleware(deleteWonderGirlSchema),
    authenticationMiddleWare,
    WonderGirlsController.deleteWonderGirl,
    responseValidationMiddleware(deleteWonderGirlSchema)
  )

wonderGirlsRoutes
  .route('/update-status')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    WonderGirlsController.updateWonderGirlStatus,
    responseValidationMiddleware()
  )

export default wonderGirlsRoutes
