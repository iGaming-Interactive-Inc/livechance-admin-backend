import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import crypto from 'crypto'
import { Buffer } from 'buffer'
import config from '../../configs/app.config'

const schemas = {
  type: 'object',
  properties: {
    userId: { type: 'number' },
    name: { type: 'string' },
    startTime: { type: 'string' },
    endTime: { type: 'string' },
    meetingId: { type: 'string' }
  },
  required: ['userId', 'meetingId']
}

const constraints = ajv.compile(schemas)
export default class PublishLiveStreamService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { LiveStreamMetadata: LiveStreamModel, User: UserModel },
      sequelizeTransaction
    } = this.context
    const { userId } = this.args
    const APP_ID = config.get('zegocloud.appId')
    const ZEGO_SECRET_KEY = config.get('zegocloud.secretKey')
    const IV = crypto.randomBytes(16)

    const usersDetails = await UserModel.findOne({ where: { id: userId } })
    if (!usersDetails) return this.addError('InvalidUserErrorType')

    await LiveStreamModel.create({ ...this.args }, { transaction: sequelizeTransaction })
    usersDetails.isLiveStreamingActive = true
    await usersDetails.save({ transaction: sequelizeTransaction })

    const payload = {
      app_id: APP_ID,
      user_id: userId,
      nonce: Math.floor(Math.random() * 100000),
      expire_at: Math.floor(Date.now() / 1000) + config.get('jwt.loginTokenExpiry')
    }

    const payloadString = JSON.stringify(payload)

    // Encrypt the payload
    const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ZEGO_SECRET_KEY), IV)
    let encrypted = cipher.update(payloadString, 'utf8', 'base64')
    encrypted += cipher.final('base64')

    // Combine IV with the encrypted payload
    const token = {
      iv: IV.toString('base64'),
      encryptedData: encrypted
    }
    const zegocloudToken = Buffer.from(JSON.stringify(token)).toString('base64')

    return { message: 'Live stream is created', zegocloudToken, success: true, errors: [] }
  }
}
