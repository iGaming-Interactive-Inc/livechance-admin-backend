import config from '../../configs/app.config'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import RestartAtomicRouletteService from '../games/restartAtomicRoulette.service'

const schema = {
  type: 'object',
  properties: {
    meetingName: { type: 'string' },
    videoFile: { type: 'object' }, // Expecting file buffer from multipart form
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
    console.log('✌️bucketName --->', bucketName)
    const fileKey = `input/${meetingName}_${uuid()}`.replace(/\s/g, '')
    console.log('✌️fileKey --->', fileKey)

    AWS.config.update({
      accessKeyId: config.get('aws.s3.access_key_id'),
      secretAccessKey: config.get('aws.s3.secret_access_key'),
      region: config.get('aws.s3.region')
    })

    const s3 = new AWS.S3()

    const ratingRecord = await RatingModel.findOne({ where: { ratings: rating } })
    if (!ratingRecord) return this.addError('InvalidRatingErrorType')

    // Initiate Multipart Upload
    const createRes = await s3.createMultipartUpload({
      Bucket: bucketName,
      Key: fileKey,
      ContentType: videoFile.mimetype
    }).promise()
    console.log('✌️createRes --->', createRes)

    const uploadId = createRes.UploadId
    const partSize = 200 * 1024 * 1024 // 200 MB
    const buffer = videoFile.buffer
    const parts = []
    let partNum = 1

    try {
      for (let start = 0; start < buffer.length; start += partSize) {
        const end = Math.min(start + partSize, buffer.length)
        const partBuffer = buffer.slice(start, end)

        const uploadPartRes = await s3.uploadPart({
          Bucket: bucketName,
          Key: fileKey,
          PartNumber: partNum,
          UploadId: uploadId,
          Body: partBuffer
        }).promise()

        parts.push({ ETag: uploadPartRes.ETag, PartNumber: partNum })
        partNum++
      }

      const completeRes = await s3.completeMultipartUpload({
        Bucket: bucketName,
        Key: fileKey,
        UploadId: uploadId,
        MultipartUpload: { Parts: parts }
      }).promise()

      // Save to DB
      await UserModel.update(
        { isLiveStreamingActive: true },
        { where: { id: userId }, transaction: sequelizeTransaction }
      )

      await LiveStreamModel.create({
        userId,
        name: meetingName,
        meetingId,
        defaultStreamUrl: completeRes.Location,
        isLiveStreamActive: true,
        ratingId: ratingRecord.id
      }, { transaction: sequelizeTransaction })

      const restartRound = await RestartAtomicRouletteService.run({
        userId,
        isLiveStreamingActive: true,
        meetingId
      }, this.context)

      if (!restartRound) return this.addError('SomethingWentWrongErrorType', 'Unable to start game round')

      return {
        url: completeRes.Location,
        message: 'File uploaded successfully using multipart upload'
      }
    } catch (error) {
      console.log('✌️error --->', error)
      // Abort upload if anything fails
      await s3.abortMultipartUpload({
        Bucket: bucketName,
        Key: fileKey,
        UploadId: uploadId
      }).promise()

      return this.addError('FileUploadFailedErrorType', error.message || 'Multipart upload failed')
    }
  }
}
// Note: This code implements a multipart upload to S3 for large video files, breaking them into chunks of 5 MB each.
