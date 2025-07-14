import express from 'express'
import multer from 'multer'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import GameImagesController from '../../../controllers/gameImages.controller'

const upload = multer()
const gameImagesRoutes = express.Router()

const postCreateGameImageSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      imageFile: { type: 'object' },
      gameId: { type: 'string' },
      enabled: { type: 'string' }
    },
    required: ['name', 'enabled', 'gameId']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        gameImage: { $ref: '/gameImages.json#' }
      }
    }
  }
}

const getAllGameImagesSchema = {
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
          items: { $ref: '/gameImages.json#' }
        }
      }
    }
  }
}

const getGameImageDetailsSchema = {
  querySchema: {
    type: 'object',
    properties: {
      gameImageId: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        gameImage: { $ref: '/gameImages.json#' }
      }
    }
  }
}

const deleteGameImageSchema = {
  paramsSchema: {
    type: 'object',
    properties: {
      gameImageId: { type: 'string' }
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

const putUpdateGameImageSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      id: { type: 'string' },
      name: { type: 'string' },
      imageFile: { type: 'object' },
      gameId: { type: 'string' },
      enabled: { type: 'string' }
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

gameImagesRoutes
  .route('/create')
  .post(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(postCreateGameImageSchema),
    authenticationMiddleWare,
    GameImagesController.createGameImage,
    responseValidationMiddleware(postCreateGameImageSchema)
  )

gameImagesRoutes
  .route('/list')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getAllGameImagesSchema),
    authenticationMiddleWare,
    GameImagesController.getAllGameImages,
    responseValidationMiddleware(getAllGameImagesSchema)
  )

gameImagesRoutes
  .route('/details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getGameImageDetailsSchema),
    authenticationMiddleWare,
    GameImagesController.getGameImageDetails,
    responseValidationMiddleware(getGameImageDetailsSchema)
  )

gameImagesRoutes
  .route('/delete')
  .delete(
    contextMiddleware(true),
    requestValidationMiddleware(deleteGameImageSchema),
    authenticationMiddleWare,
    GameImagesController.deleteGameImage,
    responseValidationMiddleware(deleteGameImageSchema)
  )

gameImagesRoutes
  .route('/update')
  .put(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(putUpdateGameImageSchema),
    authenticationMiddleWare,
    GameImagesController.updateGameImage,
    responseValidationMiddleware(putUpdateGameImageSchema)
  )

export default gameImagesRoutes
