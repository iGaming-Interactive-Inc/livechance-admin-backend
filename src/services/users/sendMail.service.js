import axios from 'axios'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'

const schema = {
  type: 'object',
  properties: {
    content: { type: 'string' },
    subject: { type: 'string' },
    userId: { type: 'number' }
  },
  required: ['content', 'subject', 'userId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to send custom mail to the user
 * @export
 * @class SendCustomEmailService
 * @extends {ServiceBase}
 */

export default class SendCustomEmailService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        User: UserModel,
        CustomMail: CustomMailModel
      },
      sequelizeTransaction
    } = this.context

    const { userId, subject, content } = this.args

    const user = await UserModel.findOne({
      where: { id: userId },
      transaction: sequelizeTransaction
    })

    if (!user) {
      return this.addError('UserNotExistsErrorType')
    }

    try {
      const response = await axios.post(`${config.get('game_engine_url')}/api/v1/mail/send-custom-mail`, {
        email: user.email,
        subject,
        content
      })
      await CustomMailModel.create({
        receiverId: user.id,
        receiverMail: user.email,
        subject,
        mail: content

      },
      { transaction: sequelizeTransaction })
      return response.data.data
    } catch (error) {
      console.log('error', error)
      this.addError('InternalServerErrorType')
    }
  }
}
