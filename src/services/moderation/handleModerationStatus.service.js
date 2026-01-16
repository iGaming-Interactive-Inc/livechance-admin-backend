import ZEGOModerationHelper from '../../helpers/zegoModeration.helper'
import Logger from '../../libs/logger'
import ServiceBase from '../../libs/serviceBase'

class HandleModerationStatusService extends ServiceBase {
  async run () {
    const { payload } = this.context

    try {
      Logger.info('📋 Processing moderation status update', { taskId: payload.task_id })

      const parsedStatus = ZEGOModerationHelper.parseStatusPayload(payload)

      const ModTask = this.models.ModTask

      // Find and update task
      const modTask = await ModTask.findOne({
        where: { task_id: parsedStatus.taskId }
      })

      if (!modTask) {
        Logger.warn('⚠️ Moderation task not found for status', {
          taskId: parsedStatus.taskId
        })
        return { success: false, error: 'Task not found' }
      }

      // Update task status
      await modTask.update({
        status: parsedStatus.status,
        error_message: parsedStatus.errorCode ? parsedStatus.message : null
      })

      Logger.info('✅ Task status updated', {
        taskId: parsedStatus.taskId,
        status: parsedStatus.status,
        message: parsedStatus.message
      })

      return {
        success: true,
        taskId: parsedStatus.taskId,
        status: parsedStatus.status
      }
    } catch (error) {
      Logger.error('❌ Failed to handle moderation status', {
        error: error.message,
        taskId: this.context.payload?.task_id
      })

      const err = new Error('Failed to process moderation status')
      err.code = 'HANDLE_STATUS_ERROR'
      err.details = error.message || error
      throw err
    }
  }
}

export default HandleModerationStatusService
