import ZEGOModerationHelper from '../../helpers/zegoModeration.helper'
import Logger from '../../libs/logger'
import ServiceBase from '../../libs/serviceBase'

class StopModerationService extends ServiceBase {
  async run () {
    const { taskId } = this.context

    try {
      Logger.info('🛑 Stopping content moderation', { taskId })

      const ModTask = this.models.ModTask

      // Find task in database
      const modTask = await ModTask.findOne({
        where: { task_id: taskId }
      })

      if (!modTask) {
        throw new Error(`Moderation task not found: ${taskId}`)
      }

      // Call ZEGOCLOUD API to stop monitoring
      const zegoResponse = await ZEGOModerationHelper.stopCensorVideoV2(taskId)

      if (!zegoResponse.success) {
        throw new Error('ZEGOCLOUD API call failed')
      }

      // Update task status in database
      await modTask.update({
        status: 'stopped',
        stopped_at: new Date()
      })

      Logger.info('✅ Moderation task stopped', {
        taskId,
        dbId: modTask.id,
        stoppedAt: modTask.stopped_at
      })

      return {
        success: true,
        taskId,
        status: 'stopped',
        stoppedAt: modTask.stopped_at
      }
    } catch (error) {
      Logger.error('❌ Failed to stop moderation', {
        error: error.message,
        taskId,
        code: error.code
      })

      const err = new Error('Failed to stop content moderation')
      err.code = 'STOP_MODERATION_ERROR'
      err.details = error.message || error
      throw err
    }
  }
}

export default StopModerationService
