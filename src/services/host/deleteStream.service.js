// import AWS from 'aws-sdk'
import ajv from '../../libs/ajv'
import axios from 'axios'
import config from '../../configs/app.config'
import ServiceBase from '../../libs/serviceBase'
// import config from '../../configs/app.config'
import { Op } from 'sequelize'

const schema = {
  type: 'object',
  properties: {
    meetingId: { type: 'string' }
  },
  required: ['meetingId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to delete asset
 * @export
 * @class DeleteAssetService
 * @extends {ServiceBase}
 */
export default class DeleteStreamService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { LiveStreamMetadata: LiveStreamModel, User: UserModel },
      sequelizeTransaction
    } = this.context

    const { meetingId } = this.args
    const meeting = await LiveStreamModel.findOne({
      where: {
        meetingId: meetingId,
        defaultStreamUrl: {
          [Op.ne]: null
        }
      },
      transaction: sequelizeTransaction
    })
    if (!meeting) {
      return this.addError('RecordNotFoundErrorType', 'Strean not found')
    }
    console.log('meeting-------------------------------------', meeting)
    const userDetails = await UserModel.findOne({ where: { id: meeting.userId, isLiveStreamingActive: true }, attributes: ['id', 'isLiveStreamingActive'] })
    if (!userDetails) return this.addError('HostNotFoundErrorType', `userId ${meeting.userId}`)
    // const bucketName = config.get('aws.s3.bucket_name')
    console.log('userDetails-------------------------------------', userDetails)
    try {
      // Configuring AWS S3 object
      // await AWS.config.update({
      //   accessKeyId: config.get('aws.s3.access_key_id') || null,
      //   secretAccessKey: config.get('aws.s3.secret_access_key') || null,
      //   region: config.get('aws.s3.region')
      // })

      // const s3 = new AWS.S3()
      // const params = {
      //   Bucket: bucketName,
      //   Key: meeting.defaultStreamUrl
      // }

      // await s3.deleteObject(params).promise()

      await LiveStreamModel.destroy({
        where: { meetingId },
        transaction: sequelizeTransaction
      })
      if (userDetails.isLiveStreamingActive === true) {
        userDetails.isLiveStreamingActive = false
        await userDetails.save({ transaction: sequelizeTransaction })
      }

      // await axios.post(`${config.get('user_backend_app_url')}/api/v1/bonus/claim-user-bonus`, {
      //   bonusId: newBonus.id,
      //   bonusType: newBonus.bonusType
      // })
      //  await axios.post(`${config.get('user_backend_app_url')}/api/v1/user-host/delete-stream`, {
      //   userId: userDetails.id
      //  })

      await axios.post(`${config.get('user_backend_app_url')}/api/v1/user-host/delete-stream`, {
        userId: userDetails.id
      })
      return {
        message: 'File deleted successfully'
      }
    } catch (e) {
      console.log('Error deleting file:', e)
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
