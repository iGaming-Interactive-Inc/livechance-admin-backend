import express from 'express'
import CmsController from '../../../controllers/cms.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const cmsRoutes = express.Router()

const postCreateCmsSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      title: { type: 'string' },
      slug: { type: 'string' },
      content: { type: 'string' }
    },
    required: ['title', 'slug', 'content']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        cms: { $ref: '/cms.json#' }
      },
      required: ['message']
    }
  }
}

const putUpdateCmsSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      cmsId: { type: 'string' },
      title: { type: 'string' },
      slug: { type: 'string' },
      content: { type: 'string' }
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

const getAllCmsSchema = {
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
          items: { $ref: '/cms.json#' }
        }
      }
    }
  }
}

const getCmsDetailsSchema = {
  querySchema: {
    type: 'object',
    properties: {
      cmsId: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        cms: { $ref: '/cms.json#' }
      }
    }
  }
}

const putUpdateCmsStatusSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      cmsStatus: { type: 'boolean' },
      cmsId: { type: 'string' }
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

cmsRoutes
  .route('/create-cms')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(postCreateCmsSchema),
    authenticationMiddleWare,
    CmsController.createCms,
    responseValidationMiddleware(postCreateCmsSchema)
  )

cmsRoutes
  .route('/update-cms')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(putUpdateCmsSchema),
    authenticationMiddleWare,
    CmsController.updateCms,
    responseValidationMiddleware(putUpdateCmsSchema)
  )

cmsRoutes
  .route('/all-cms')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getAllCmsSchema),
    authenticationMiddleWare,
    CmsController.getAllCms,
    responseValidationMiddleware(getAllCmsSchema)
  )

cmsRoutes
  .route('/update-cms-status')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(putUpdateCmsStatusSchema),
    authenticationMiddleWare,
    CmsController.updateCmsStatus,
    responseValidationMiddleware(putUpdateCmsStatusSchema)
  )

cmsRoutes
  .route('/cms-details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getCmsDetailsSchema),
    authenticationMiddleWare,
    CmsController.getCmsDetails,
    responseValidationMiddleware(getCmsDetailsSchema)
  )

export default cmsRoutes
