import express from 'express'
import contextMiddleware from '../../../middlewares/context.middleware'
import HostController from '../../../controllers/host.controller'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'
import multer from 'multer'

const hostRoutes = express.Router()
const upload = multer()

const endLiveStreamSchema = {
  bodySchema: {
    type: 'object',
    properties: {
      userId: { type: ['number', 'string'] },
      meetingId: { type: 'string' }
    },
    required: ['userId', 'meetingId']
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        message: { type: 'string' }
      },
      required: ['message']
    }
  }
}

const getActiveLiveStreamsSchema = {
  querySchema: {
    type: 'object',
    properties: {
      limit: { type: ['number', 'string'] },
      offset: { type: ['number', 'string'] },
      status: { type: 'string' }
    }
  },
  responseSchema: {
    default: {
      type: 'object',
      properties: {
        count: { type: 'number' },
        rows: { type: 'array' }
      }
    }
  }
}

// const postHostSchemas = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       firstName: { type: 'string' },
//       lastName: { type: 'string' },
//       userName: { type: 'string' },
//       phone: { type: 'string' },
//       email: { type: 'string' },
//       password: { type: 'string' },
//       dateOfBirth: { type: 'string' },
//       countryCode: { type: 'string' },
//       active: { type: 'boolean' },
//       emailVerified: { type: 'boolean' }
//     },
//     required: ['email', 'userName', 'password']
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

// const postLoginSchemas = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       userNameOrEmail: { type: 'string' },
//       password: { type: 'string' }
//     },
//     required: ['userNameOrEmail', 'password']
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         accessToken: { type: 'string' },
//         host: {
//           type: 'object',
//           properties: {
//             id: { type: 'string' },
//             firstName: { $ref: '/host.json#/properties/firstName' },
//             lastName: { $ref: '/host.json#/properties/lastName' },
//             userName: { $ref: '/host.json#/properties/userName' },
//             phone: { $ref: '/host.json#/properties/phone' },
//             email: { $ref: '/host.json#/properties/email' },
//             dateOfBirth: { $ref: '/host.json#/properties/dateOfBirth' },
//             countryCode: { $ref: '/host.json#/properties/countryCode' },
//             active: { $ref: '/host.json#/properties/active' },
//             emailVerified: { $ref: '/host.json#/properties/emailVerified' }
//           }
//         }
//       }
//     }
//   }
// }

// const getHostDetailsSchemas = {
//   querySchema: {
//     type: 'object',
//     properties: {
//       hostId: { type: 'string' }
//     }
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         hostDetails: { type: 'object' },
//         properties: {
//           id: { type: 'string' },
//           firstName: { type: 'string' },
//           lastName: { type: 'string' },
//           userName: { type: 'string' },
//           phone: { type: 'string' },
//           email: { type: 'string' },
//           dateOfBirth: { type: 'string' },
//           countryCode: { type: 'string' },
//           active: { type: 'boolean' },
//           emailVerified: { type: 'boolean' }
//         }
//       }
//     }
//   }
// }

// // const getTotalTipSchemas = {
// //   querySchema: {
// //     type: 'object',
// //     properties: {
// //       hostId: { type: 'number' }
// //     }
// //   },
// //   responseSchema: {
// //     default: {
// //       type: 'object',
// //       properties: {
// //         totalTip: { type: 'number' }
// //       }
// //     }
// //   }
// // }

// const getListOfHostSchema = {
//   querySchema: {
//     type: 'object',
//     properties: {
//       limit: { type: 'string' },
//       offset: { type: 'string' },
//       userName: { type: 'string' },
//       email: { type: 'string' },
//       status: { type: 'string' }
//     }
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         count: { type: 'number' },
//         result: { type: 'array' },
//         successful: { type: 'boolean' }
//       }
//     }
//   }
// }

// const editHostProfileSchema = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       id: { type: 'string' },
//       firstName: { type: 'string' },
//       lastName: { type: 'string' },
//       userName: { type: 'string' },
//       phone: { type: 'string' },
//       email: { type: 'string' },
//       dateOfBirth: { type: 'string' },
//       countryCode: { type: 'string' },
//       active: { type: 'boolean' },
//       emailVerified: { type: 'boolean' }
//     }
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

// const postLiveStreamSchema = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       hostId: { type: 'number' },
//       name: { type: 'string' },
//       startTime: { type: 'string' },
//       endTime: { type: 'string' },
//       meetingId: { type: 'string' }
//     },
//     required: ['hostId', 'meetingId']
//   },
//   responseSchema: {
//     default: {
//       type: 'object',
//       properties: {
//         message: { type: 'string' },
//         success: { type: 'boolean' },
//         zegocloudToken: { type: 'string' }
//       }
//     }
//   }
// }

// const addWalletToHostSchema = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       hostId: { type: 'string' },
//       amount: { type: 'number', minimum: 0 }
//     },
//     required: ['hostId', 'amount']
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

// const deleteStreamSchema = {
//   bodySchema: {
//     type: 'object',
//     properties: {
//       meetingId: { type: 'string' }
//     },
//     required: ['meetingId']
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

hostRoutes
  .route('/create')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    HostController.createHost,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/login')
  .post(
    contextMiddleware(true),
    requestValidationMiddleware(),
    HostController.loginHost,
    responseValidationMiddleware()
  )
hostRoutes
  .route('/details')
  .get(
    contextMiddleware(),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.getHostDetails,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/total-tip')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    HostController.getTotalTip,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/list')
  .get(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.getListOfHost,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/edit-profile')
  .put(
    contextMiddleware(true),
    requestValidationMiddleware(),
    HostController.updateHostDetails,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/create-stream')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.publishLiveStream,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/get-transaction')
  .get(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.getHostTransaction,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/get-tip-transaction')
  .get(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.getHostTipTransaction,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/wallet/add-money')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.addMoneyToWallet,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/upload-video')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    upload.any(),
    requestValidationMiddleware(),
    HostController.uploadVideoToS3,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/list-video')
  .get(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.listVideo,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/active-live-streams')
  .get(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(getActiveLiveStreamsSchema),
    HostController.getActiveLiveStreams,
    responseValidationMiddleware(getActiveLiveStreamsSchema)
  )

hostRoutes
  .route('/end-live-stream')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(endLiveStreamSchema),
    HostController.endLiveStream,
    responseValidationMiddleware(endLiveStreamSchema)
  )
// This will be responsible to add video to Live Streaming directory
hostRoutes
  .route('/add-video-to-directory')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    upload.any(),
    requestValidationMiddleware(),
    HostController.addVideoToDirectory,
    responseValidationMiddleware()
  )

// This will be responsible to add video to Live Streaming directory
hostRoutes
  .route('/list-video-from-directory')
  .get(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.listVideoFromDirectory,
    responseValidationMiddleware()
  )

// This will be responsible to delete video from Live Streaming directory
hostRoutes
  .route('/delete-video-from-directory')
  .delete(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.deleteVideoFromDirectory,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/stream')
  .put(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(),
    HostController.startStream,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/delete-stream')
  .delete(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    HostController.deleteStream,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/online-hosts')
  .get(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    HostController.getOnlineHostDetails,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/get-settle-tip-transaction')
  .get(
    contextMiddleware(true),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    HostController.getAllSettleHostTipTransaction,
    responseValidationMiddleware()
  )

hostRoutes
  .route('/settle-tip-transaction')
  .get(
    contextMiddleware(),
    requestValidationMiddleware(),
    authenticationMiddleWare,
    HostController.SettleHostTipTransaction,
    responseValidationMiddleware()
  )

export default hostRoutes
