import config from '../../configs/app.config'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { generateSixDigitCode } from '../../utils/admin.utils'
import { s3FileUpload } from '../../utils/s3.utils'
import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import RestartAtomicRouletteService from '../games/restartAtomicRoulette.service'

const schema = {
  type: 'object',
  properties: {
    meetingName: { type: 'string' },
    videoFile: { type: 'object' },
    userId: { type: 'string' },
    meetingId: { type: 'string' },
    rating: { enum: ['G', 'X', 'R'] }
  }
}

const constraints = ajv.compile(schema)

export default class UploadVideoToS3Service extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { LiveStreamMetadata: LiveStreamModel, User: UserModel, Rating: RatingModel },
      sequelizeTransaction
    } = this.context
    const { videoFile, meetingName, userId, meetingId, rating } = this.args

    const bucketName = config.get('aws.s3.stream_bucket_name')
    let storedStreamPath = {}
    let fileName = `input/${meetingName}_${uuid()}`
    fileName = fileName.split(' ').join('')

    // Configuring AWS S3 object
    await AWS.config.update({
      accessKeyId: config.get('aws.s3.access_key_id') || null,
      secretAccessKey: config.get('aws.s3.secret_access_key') || null,
      region: config.get('aws.s3.region')
    })

    const ratings = await RatingModel.findOne({
      where: { ratings: rating }
    })

    if (!ratings) {
      return this.addError('InvalidRatingErrorType')
    }

    const bucketPath = fileName
    const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

    storedStreamPath = await s3FileUpload(s3Bucket, bucketPath, videoFile, bucketName)
    if (storedStreamPath) {
      await UserModel.update({ isLiveStreamingActive: true }, { where: { id: userId } }, { transaction: sequelizeTransaction })
      await LiveStreamModel.create({
        userId,
        name: meetingName,
        meetingId: meetingId,
        defaultStreamUrl: storedStreamPath?.Location,
        isLiveStreamActive: true,
        ratingId: ratings.id
      }, { transaction: sequelizeTransaction })

      const restartRound = await RestartAtomicRouletteService.run({ userId, isLiveStreamingActive: true, meetingId: this.args.meetingId }, this.context)
      if (!restartRound) return this.addError('SomethingWentWrongErrorType', 'Unable to start game round')

      return {
        url: storedStreamPath.Location,
        message: 'File uploaded successfully'
      }
    } else {
      return this.addError('FileUploadFailedErrorType', 'File upload failed')
    }
  }
}
