import express from 'express'
import multer from 'multer'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import CasinoController from '../../../controllers/casino.controller'
// import { checkPermission } from '../../../middlewares/checkPermission.middleware'

const upload = multer()
const casinoRoutes = express.Router()

// const putUpdateCasinoGamesSortOrderSchemas = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       gameIds: { type: 'array' }
//     }
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         message: { type: 'string' }
//       }
//     }
//   }
// }

// const putUpdateCasinoGamesCategorySchemas = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       gameCategoryId: { type: 'string' },
//       casinoGameId: { type: 'string' }

//     }
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         message: { type: 'string' }
//       }
//     }
//   }
// }

casinoRoutes
  .route('/upload-image')
  .post(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.uploadGameImage,
    responseValidationMiddleware()
  )

// casinoRoutes
//   .route('/list-games')
//   .get(
//     contextMiddleware(),
//     requestValidationMiddleware(),
//     authenticationMiddleWare,
//     // checkPermission,
//     CasinoController.getAllCasinoGames,
//     responseValidationMiddleware()
//   )

// casinoRoutes
//   .route('/casino-transactions')
//   .get(
//     contextMiddleware(),
//     requestValidationMiddleware(),
//     authenticationMiddleWare,
//     // checkPermission,
//     CasinoController.getAllCasinoTransaction,
//     responseValidationMiddleware()
//   )

// casinoRoutes
//   .route('/update-status')
//   .put(
//     contextMiddleware(true),
//     requestValidationMiddleware(),
//     authenticationMiddleWare,
//     // checkPermission,
//     CasinoController.updateCasinoStatus,
//     responseValidationMiddleware()
//   )

casinoRoutes
  .route('/providers')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.getAllProviders,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/aggregators')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.getAllAggregators,
    responseValidationMiddleware()
  )

// casinoRoutes
//   .route('/update-provider')
//   .put(
//     contextMiddleware(true),
//     upload.any(),
//     requestValidationMiddleware(),
//     authenticationMiddleWare,
//     // checkPermission,
//     CasinoController.updateCasinoProvider,
//     responseValidationMiddleware()
//   )

casinoRoutes
  .route('/update-provider-sort-order')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.updateProviderSortOrder,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/categories')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.getAllCategories,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/categories-update-status')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.updateGameCategoryStatus,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/upload-category-image')
  .post(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.uploadCategoryImage,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/create-category')
  .post(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    CasinoController.createCasinoCategory,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/update-category')
  .put(
    contextMiddleware(true),
    upload.any(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.updateCasinoCategory,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/update-sort-order')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.updateSortOrder,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/update-category-reorder')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.updateCategoryReorder,
    responseValidationMiddleware()
  )

// casinoRoutes
//   .route('/update-isBonusBuy')
//   .put(
//     contextMiddleware(true),
//     requestValidationMiddleware(),
//     authenticationMiddleWare,
//     // checkPermission,
//     CasinoController.updateIsBonusBuy,
//     responseValidationMiddleware()
//   )

casinoRoutes
  .route('/update-provider-status')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.updateCasinoGameProviderStatus,
    responseValidationMiddleware()
  )

casinoRoutes
  .route('/update-casino-games-sort-order')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    CasinoController.updateCasinoGamesSortOrder,
    responseValidationMiddleware()
  )

// casinoRoutes
//   .route('/update-casino-games-category')
//   .put(
//     contextMiddleware(true),
//     requestValidationMiddleware(),
//     authenticationMiddleWare,
//     checkPermission,
//     CasinoController.updateCasinoGamesCategory,
//     responseValidationMiddleware()
//   )

export default casinoRoutes
