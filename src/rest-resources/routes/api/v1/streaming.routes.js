import express from 'express'
import contextMiddleware from '../../../middlewares/context.middleware'
import StreamingController from '../../../controllers/streaming.controller'
import requestValidationMiddleware from '../../../middlewares/requestValidation.middleware'
import responseValidationMiddleware from '../../../middlewares/responseValidation.middleware'
import authenticationMiddleWare from '../../../middlewares/authentication.middleware'

const streamingRoutes = express.Router()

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

streamingRoutes
  .route('/active-live-streams')
  .get(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(getActiveLiveStreamsSchema),
    StreamingController.getActiveLiveStreams,
    responseValidationMiddleware(getActiveLiveStreamsSchema)
  )

streamingRoutes
  .route('/end-live-stream')
  .post(
    contextMiddleware(true),
    authenticationMiddleWare,
    requestValidationMiddleware(endLiveStreamSchema),
    StreamingController.endLiveStream,
    responseValidationMiddleware(endLiveStreamSchema)
  )

export default streamingRoutes
