import Logger from '../../libs/logger'
import ZEGOModerationHelper from '../../helpers/zegoModeration.helper'
import StartModerationService from '../../services/moderation/startModeration.service'
import StopModerationService from '../../services/moderation/stopModeration.service'
import HandleModerationResultService from '../../services/moderation/handleModerationResult.service'
import HandleModerationStatusService from '../../services/moderation/handleModerationStatus.service'

class ModerationController {
  /**
   * Start content moderation session
   * POST /api/v1/moderation/start
   */
  static async startModeration (req, res, next) {
    try {
      const { roomId, eventId } = req.body
      const adminId = req.user?.id

      Logger.info('📡 Received start moderation request', { roomId, eventId, adminId })

      const callbackUrls = {
        result: `${process.env.ADMIN_BACKEND_URL || 'http://localhost:9102'}/webhooks/moderation/result`,
        status: `${process.env.ADMIN_BACKEND_URL || 'http://localhost:9102'}/webhooks/moderation/status`
      }

      const service = new StartModerationService({
        roomId,
        eventId,
        callbackUrls,
        adminId
      })

      const result = await service.run()

      return res.json({
        code: 'START_MODERATION_SUCCESS',
        message: 'Moderation started successfully',
        data: result
      })
    } catch (error) {
      Logger.error('❌ Start moderation failed', { error: error.message })
      next(error)
    }
  }

  /**
   * Stop content moderation session
   * POST /api/v1/moderation/stop
   */
  static async stopModeration (req, res, next) {
    try {
      const { taskId } = req.body

      Logger.info('📡 Received stop moderation request', { taskId })

      const service = new StopModerationService({ taskId })
      const result = await service.run()

      return res.json({
        code: 'STOP_MODERATION_SUCCESS',
        message: 'Moderation stopped successfully',
        data: result
      })
    } catch (error) {
      Logger.error('❌ Stop moderation failed', { error: error.message })
      next(error)
    }
  }

  /**
   * Get active moderation tasks
   * GET /api/v1/moderation/tasks
   */
  static async getTasks (req, res, next) {
    try {
      const { status = 'running', limit = 20, offset = 0 } = req.query

      Logger.info('📡 Fetching moderation tasks', { status, limit, offset })

      const ModTask = req.app.locals.models.ModTask

      const where = status ? { status } : {}

      const { rows, count } = await ModTask.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['created_at', 'DESC']]
      })

      return res.json({
        code: 'GET_TASKS_SUCCESS',
        message: 'Tasks retrieved successfully',
        data: {
          tasks: rows,
          pagination: {
            total: count,
            limit: parseInt(limit),
            offset: parseInt(offset)
          }
        }
      })
    } catch (error) {
      Logger.error('❌ Get tasks failed', { error: error.message })
      next(error)
    }
  }

  /**
   * Get moderation results
   * GET /api/v1/moderation/results
   */
  static async getResults (req, res, next) {
    try {
      const { riskLevel, resultType, limit = 20, offset = 0 } = req.query

      Logger.info('📡 Fetching moderation results', {
        riskLevel,
        resultType,
        limit,
        offset
      })

      const StreamResult = req.app.locals.models.StreamResult

      const where = {}
      if (riskLevel) where.risk_level = riskLevel
      if (resultType) where.result_type = resultType

      const { rows, count } = await StreamResult.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['created_at', 'DESC']]
      })

      return res.json({
        code: 'GET_RESULTS_SUCCESS',
        message: 'Results retrieved successfully',
        data: {
          results: rows,
          pagination: {
            total: count,
            limit: parseInt(limit),
            offset: parseInt(offset)
          }
        }
      })
    } catch (error) {
      Logger.error('❌ Get results failed', { error: error.message })
      next(error)
    }
  }

  /**
   * Webhook: Receive moderation results from ZEGOCLOUD
   * POST /webhooks/moderation/result
   */
  static async handleResultCallback (req, res, next) {
    try {
      const signature = req.get('X-Zego-Signature')
      const payload = req.body
      const rawBody = req.rawBody || JSON.stringify(payload)

      Logger.info('🔔 Received moderation result webhook', {
        taskId: payload.task_id,
        signature: signature?.slice(0, 16) + '...'
      })

      // Verify webhook signature
      if (!ZEGOModerationHelper.verifyWebhookSignature(rawBody, signature)) {
        Logger.warn('⚠️ Invalid webhook signature detected', { taskId: payload.task_id })
        return res.status(401).json({
          code: 'INVALID_SIGNATURE',
          message: 'Webhook signature verification failed'
        })
      }

      // Return 200 OK immediately (async processing)
      res.status(200).json({ code: 'ACK', message: 'Webhook received' })

      // Process asynchronously
      try {
        const service = new HandleModerationResultService({ payload })
        await service.run()
      } catch (error) {
        Logger.error('❌ Async result processing failed', { error: error.message })
      }
    } catch (error) {
      Logger.error('❌ Result callback processing failed', { error: error.message })
      next(error)
    }
  }

  /**
   * Webhook: Receive status updates from ZEGOCLOUD
   * POST /webhooks/moderation/status
   */
  static async handleStatusCallback (req, res, next) {
    try {
      const signature = req.get('X-Zego-Signature')
      const payload = req.body
      const rawBody = req.rawBody || JSON.stringify(payload)

      Logger.info('🔔 Received moderation status webhook', {
        taskId: payload.task_id,
        status: payload.status,
        signature: signature?.slice(0, 16) + '...'
      })

      // Verify webhook signature
      if (!ZEGOModerationHelper.verifyWebhookSignature(rawBody, signature)) {
        Logger.warn('⚠️ Invalid webhook signature detected', { taskId: payload.task_id })
        return res.status(401).json({
          code: 'INVALID_SIGNATURE',
          message: 'Webhook signature verification failed'
        })
      }

      // Return 200 OK immediately (async processing)
      res.status(200).json({ code: 'ACK', message: 'Webhook received' })

      // Process asynchronously
      try {
        const service = new HandleModerationStatusService({ payload })
        await service.run()
      } catch (error) {
        Logger.error('❌ Async status processing failed', { error: error.message })
      }
    } catch (error) {
      Logger.error('❌ Status callback processing failed', { error: error.message })
      next(error)
    }
  }
}

export default ModerationController
