import express from 'express'
import multer from 'multer'
import AssetController from '../../../controllers/asset.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const upload = multer()
const assetsRoutes = express.Router()

// const getHelloSchemas = {
//   querySchema: {
//     $ref: '/demo.json'
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         message: { type: 'string' }
//       },
//       required: ['message']
//     }
//   }
// }

assetsRoutes
  .route('/create-asset')
  .post(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AssetController.createAsset,
    responseValidationMiddleware()
  )

assetsRoutes
  .route('/:assetId/delete-asset')
  .delete(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AssetController.deleteAsset,
    responseValidationMiddleware()
  )

assetsRoutes
  .route('/all-assets')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AssetController.getAllAssets,
    responseValidationMiddleware()
  )

assetsRoutes
  .route('/asset-details')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    AssetController.getAssetDetails,
    responseValidationMiddleware()
  )
export default assetsRoutes
