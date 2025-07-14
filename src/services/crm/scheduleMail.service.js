import axios from 'axios'
import config from '../../configs/app.config'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    crmId: { type: 'string' },
    userCategory: { type: 'string' },
    scheduledAt: { type: 'string' }
  },
  required: ['crmId', 'userCategory', 'scheduledAt']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to send email template for preview
 * @class ScheduleMailService
 * @extends {ServiceBase}
 */
export default class ScheduleMailService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { crmId, userCategory, scheduledAt } = this.args

    try {
      await axios.post(`${config.get('game_engine_url')}/api/v1/mail/send-scheduled-mail`, {
        crmId,
        userCategory,
        emailTimeSchedule: scheduledAt
      })

      return {
        message: 'Mails scheduled'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'SomethingWentWrong')
    }
  }
}
