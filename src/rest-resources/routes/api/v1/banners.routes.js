import express from 'express'
import multer from 'multer'
import BannerController from '../../../controllers/banner.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const upload = multer()
const bannersRoutes = express.Router()

const postCreateBannerSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      imageFile: { type: 'object' },
      redirectUrl: { type: 'string' },
      bannerType: { type: 'string' },
      order: { type: 'string' },
      enabled: { type: 'string' },
      isMobile: { type: 'string' },
      mobileImageFile: { type: 'object' }
    },
    required: ['name', 'redirectUrl', 'bannerType', 'enabled']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        banner: { $ref: '/banner.json#' }
      }
    }
  }
}

const getAllBannersSchema = {
  querySchema: {
    type: 'object',
    properties: {
      limit: { type: 'string' },
      offset: { type: 'string' },
      search: { type: 'string' },
      status: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        count: { type: 'number' },
        rows: {
          type: 'array',
          items: { $ref: '/banner.json#' }
        }
      }
    }
  }
}

const getBannerDetailsSchema = {
  querySchema: {
    type: 'object',
    properties: {
      bannerId: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        banner: { $ref: '/banner.json#' }
      }
    }
  }
}

const deleteBannerSchema = {
  paramsSchema: {
    type: 'object',
    properties: {
      bannerId: { type: 'string' }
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

const putUpdateBannerSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      id: { type: 'string' },
      name: { type: 'string' },
      imageFile: { type: 'object' },
      redirectUrl: { type: 'string' },
      bannerType: { type: 'string' },
      order: { type: 'string' },
      enabled: { type: 'string' },
      isMobile: { type: 'string' },
      mobileImageFile: { type: 'object' }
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

bannersRoutes
  .route('/create-banner')
  .post(
    contextMiddleware(true),
    upload.fields([
      { name: 'imageFile', maxCount: 1 },
      { name: 'mobileImageFile', maxCount: 1 }
    ]),
    requestValidationMiddleware(postCreateBannerSchema),
    authenticationMiddleWare,
    BannerController.createBanner,
    responseValidationMiddleware(postCreateBannerSchema)
  )

bannersRoutes
  .route('/all-banners')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getAllBannersSchema),
    authenticationMiddleWare,
    BannerController.getAllBanners,
    responseValidationMiddleware(getAllBannersSchema)
  )

bannersRoutes
  .route('/banner-details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(getBannerDetailsSchema),
    authenticationMiddleWare,
    BannerController.getBannerDetails,
    responseValidationMiddleware(getBannerDetailsSchema)
  )

bannersRoutes
  .route('/delete-banner')
  .delete(
    contextMiddleware(true),
    requestValidationMiddleware(deleteBannerSchema),
    authenticationMiddleWare,
    BannerController.deleteBanner,
    responseValidationMiddleware(deleteBannerSchema)
  )

bannersRoutes
  .route('/update-banner')
  .put(
    contextMiddleware(true),
    upload.fields([
      { name: 'imageFile', maxCount: 1 },
      { name: 'mobileImageFile', maxCount: 1 }
    ]),
    requestValidationMiddleware(putUpdateBannerSchema),
    authenticationMiddleWare,
    BannerController.updateBanner,
    responseValidationMiddleware(putUpdateBannerSchema)
  )

export default bannersRoutes
