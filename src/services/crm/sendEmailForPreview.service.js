import axios from 'axios'
import config from '../../configs/app.config'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    email: { type: 'string' },
    subject: { type: 'string' },
    content: { type: 'string' },
    testData: { type: 'object' }
  },
  required: ['email', 'subject', 'content']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to send email template for preview
 * @class SendEmailForPreviewService
 * @extends {ServiceBase}
 */
export default class SendEmailForPreviewService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { email, subject, content, testData } = this.args

    try {
      await axios.post(`${config.get('game_engine_url')}/api/v1/mail/send-mail-preview`, {
        email,
        subject,
        content,
        testData
      })

      return {
        message: 'Mail sent, please check your mail.'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'SomethingWentWrong')
    }
  }
}
