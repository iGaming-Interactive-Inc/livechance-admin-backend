import config from '../../configs/app.config'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'

const schema = {
  type: 'object',
  properties: {
    meetingName: { type: 'string' },
    videoFile: { type: 'object' }
  },
  required: ['meetingName', 'videoFile']
}

const constraints = ajv.compile(schema)

export default class AddVideoToDirectoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { VideoStreamAssets: VideoStreamAssetsModel },
      sequelizeTransaction
    } = this.context
    const { videoFile, meetingName } = this.args

    const bucketName = config.get('aws.s3.stream_bucket_name')

    const fileKey = `input/${meetingName}_${uuid()}`.replace(/\s/g, '')

    AWS.config.update({
      accessKeyId: config.get('aws.s3.access_key_id'),
      secretAccessKey: config.get('aws.s3.secret_access_key'),
      region: process.env.AWS_REGION || config.get('aws.s3.region')
    })

    const s3 = new AWS.S3()

    // Initiate Multipart Upload
    const createRes = await s3.createMultipartUpload({
      Bucket: bucketName,
      Key: fileKey,
      ContentType: videoFile.mimetype
    }).promise()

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
      // Insert into VideoStreamAssets
      const createdAsset = await VideoStreamAssetsModel.create(
        {
          streamName: meetingName,
          streamingUrl: completeRes.Location,
          cloudFrontUrl: completeRes.Location // for now, same as S3
        },
        { transaction: sequelizeTransaction }
      )
      return {
        videoStreamId: uuid(),
        streamName: createdAsset.streamName,
        streamingUrl: createdAsset.streamingUrl,
        cloudFrontUrl: createdAsset.cloudFrontUrl,
        message: 'Video added to directory successfully'
      }
    } catch (error) {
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
