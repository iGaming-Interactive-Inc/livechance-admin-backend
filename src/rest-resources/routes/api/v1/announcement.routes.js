import express from 'express'
import AnnouncementController from '../../../controllers/announcement.controller'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import contextMiddleware from '../../../middlewares/context.middleware'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'

const announcementRoutes = express.Router()

// const createAnnouncementSchema = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       title: { type: 'string' },
//       status: { type: 'boolean' },
//       isPinned: { type: 'boolean' },
//       description: { type: 'string' }
//     },
//     required: ['description', 'title']
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         newAnnouncement: {
//           type: 'object',
//           properties: {
//             id: { type: 'string' },
//             title: { type: 'string' },
//             description: { type: 'string' },
//             status: { type: 'string' },
//             isPinned: { type: 'boolean' },
//             createdBy: { type: 'string' },
//             updatedBy: { type: 'string' },
//             updatedAt: { type: 'string' },
//             createdAt: { type: 'string' }
//           }
//         },
//         message: { type: 'string' }
//       },
//       required: ['message']
//     }
//   }
// }

// const updateAnnouncementSchemas = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       title: { type: 'string' },
//       status: { type: 'boolean' },
//       description: { type: 'string' },
//       isPinned: { type: 'boolean' },
//       id: { type: 'number' }
//     },
//     required: ['id']
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         updatedData: {
//           type: 'object',
//           properties: {
//             id: { type: 'number' },
//             title: { type: 'string' },
//             status: { type: 'boolean' },
//             description: { type: 'string' },
//             isPinned: { type: 'boolean' },
//             // createdBy: { type: 'number' },
//             // updatedBy: { type: 'number' },
//             createdAt: { type: 'string', format: 'date-time' },
//             updatedAt: { type: 'string', format: 'date-time' }
//           }
//         },
//         message: { type: 'string' }
//       },
//       required: ['message']
//     }
//   }
// }

// const getAnnouncementSchemas = {
//   querySchema: {
//     type: 'object',
//     properties: {
//       limit: { type: 'string' },
//       offset: { type: 'string' },
//       search: { type: 'string' },
//       startDate: { type: 'string' },
//       endDate: { type: 'string' },
//       id: { type: 'string' },
//       status: { type: 'string' },
//       isPinned: { type: 'string' }
//     }
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         announcementDetails: {
//           type: ['object'],
//           properties: {
//             count: { type: 'number' },
//             rows: {
//               type: 'array',
//               items: {
//                 type: 'object',
//                 properties: {
//                   id: { type: 'string' },
//                   title: { type: 'string' },
//                   status: { type: 'boolean' },
//                   description: { type: 'string' },
//                   isPinned: { type: 'boolean' },
//                   createdBy: { type: 'number' },
//                   updatedBy: { type: 'number' },
//                   createdAt: { type: 'string' },
//                   updatedAt: { type: 'string' }
//                 }
//               }
//             }

//           }
//         },
//         message: { type: 'string' }
//       },
//       required: ['message']
//     }
//   }
// }

announcementRoutes
  .route('/create')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    // requestValidationMiddleware(createAnnouncementSchema),
    authenticationMiddleWare,
    // checkPermission,
    AnnouncementController.createAnnouncement,
    responseValidationMiddleware()
    // responseValidationMiddleware(createAnnouncementSchema)
  )
announcementRoutes
  .route('/update')
  .put(
    contextMiddleware(true),
    // requestValidationMiddleware(updateAnnouncementSchemas),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    // checkPermission,
    AnnouncementController.updateAnnouncement,
    responseValidationMiddleware()
    // responseValidationMiddleware(updateAnnouncementSchemas)
  )
announcementRoutes
  .route('/get')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    // requestValidationMiddleware(getAnnouncementSchemas),
    authenticationMiddleWare,
    // checkPermission,
    AnnouncementController.getAnnouncement,
    responseValidationMiddleware()
    // responseValidationMiddleware(getAnnouncementSchemas)
  )

export default announcementRoutes
