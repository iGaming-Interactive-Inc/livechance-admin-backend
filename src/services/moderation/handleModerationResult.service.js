import Logger from '../../libs/logger'
import ZEGOModerationHelper from '../../helpers/zegoModeration.helper'
import ServiceBase from '../../libs/serviceBase'

class HandleModerationResultService extends ServiceBase {
  async run () {
    const { payload } = this.context

    try {
      Logger.info('📊 Processing moderation result', { taskId: payload.task_id })

      const parsedResult = ZEGOModerationHelper.parseResultPayload(payload)

      const StreamResult = this.models.StreamResult
      const ModTask = this.models.ModTask
      const ModerationAction = this.models.ModerationAction

      // Find associated task
      const modTask = await ModTask.findOne({
        where: { task_id: parsedResult.taskId }
      })

      if (!modTask) {
        Logger.warn('⚠️ Moderation task not found for result', {
          taskId: parsedResult.taskId
        })
        return { success: false, error: 'Task not found' }
      }

      // Store result in database
      const result = await StreamResult.create({
        task_id: modTask.id,
        risk_level: parsedResult.riskLevel,
        result_type: parsedResult.resultType,
        flagged_text: parsedResult.flaggedText,
        audio_url: parsedResult.audioUrl,
        frame_url: parsedResult.frameUrl,
        business_labels: parsedResult.businessLabels,
        full_details: parsedResult.fullDetails
      })

      Logger.info('✅ Result stored in database', {
        resultId: result.id,
        riskLevel: parsedResult.riskLevel
      })

      // Handle based on risk level
      if (parsedResult.riskLevel === 'REJECT') {
        // Auto-block and create audit action
        await ModerationAction.create({
          result_id: result.id,
          task_id: modTask.id,
          action_type: 'block_user',
          reason: `Auto-blocked due to: ${parsedResult.flaggedText}`,
          action_by: 'system',
          severity: 'high'
        })

        Logger.info('🚫 Content auto-blocked', {
          resultId: result.id,
          flaggedText: parsedResult.flaggedText
        })
      } else if (parsedResult.riskLevel === 'REVIEW') {
        // Escalate for admin review
        await ModerationAction.create({
          result_id: result.id,
          task_id: modTask.id,
          action_type: 'escalate',
          reason: `Requires review: ${parsedResult.flaggedText}`,
          action_by: 'system',
          severity: 'medium'
        })

        Logger.info('⚠️ Content escalated for review', {
          resultId: result.id,
          flaggedText: parsedResult.flaggedText
        })
      }

      return {
        success: true,
        resultId: result.id,
        riskLevel: parsedResult.riskLevel,
        action: parsedResult.riskLevel === 'REJECT' ? 'blocked' : 'escalated'
      }
    } catch (error) {
      Logger.error('❌ Failed to handle moderation result', {
        error: error.message,
        taskId: this.context.payload?.task_id
      })

      const err = new Error('Failed to process moderation result')
      err.code = 'HANDLE_RESULT_ERROR'
      err.details = error.message || error
      throw err
    }
  }
}

export default HandleModerationResultService
