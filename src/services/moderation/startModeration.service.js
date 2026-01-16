import ZEGOModerationHelper from '../../helpers/zegoModeration.helper'
import Logger from '../../libs/logger'
import ServiceBase from '../../libs/serviceBase'

class StartModerationService extends ServiceBase {
  async run () {
    const { roomId, eventId, callbackUrls } = this.context

    try {
      Logger.info('🎯 Starting content moderation', { roomId, eventId })

      // Call ZEGOCLOUD API
      const zegoResponse = await ZEGOModerationHelper.startCensorVideoV2(
        roomId,
        eventId,
        callbackUrls
      )

      if (!zegoResponse.success) {
        throw new Error('ZEGOCLOUD API call failed')
      }

      const taskId = zegoResponse.taskId
      const ModTask = this.models.ModTask

      // Create task record in database
      const modTask = await ModTask.create({
        task_id: taskId,
        room_id: roomId,
        event_id: eventId,
        status: 'running',
        created_by: this.context.adminId || null,
        started_at: new Date()
      })

      Logger.info('✅ Moderation task created', {
        taskId,
        dbId: modTask.id,
        roomId
      })

      return {
        success: true,
        taskId,
        status: 'running',
        dbId: modTask.id,
        startedAt: modTask.started_at
      }
    } catch (error) {
      Logger.error('❌ Failed to start moderation', {
        error: error.message,
        roomId,
        eventId,
        code: error.code
      })

      const err = new Error('Failed to start content moderation')
      err.code = 'START_MODERATION_ERROR'
      err.details = error.message || error
      throw err
    }
  }
}

export default StartModerationService
