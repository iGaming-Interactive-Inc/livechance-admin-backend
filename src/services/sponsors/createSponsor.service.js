import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FetchAndDelete, s3FileUpload } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    file: { type: 'object' },
    redirectUrl: { type: 'string' },
    enabled: { type: 'string' }
  },
  required: ['name', 'file', 'redirectUrl', 'enabled']
}
const constraints = ajv.compile(schema)

export default class CreateSponsorService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdSponsor: AdSponsorModel },
      sequelizeTransaction
    } = this.context

    const { name, file, redirectUrl, enabled } = this.args
    const bucketName = config.get('aws.s3.bucket_name')

    try {
      let storedImagePath = {}
      const originalName = file.originalname.split('.')[0]
      let fileName = `${originalName}_${uuid()}.${file.mimetype.split('/')[1]}`
      fileName = fileName.split(' ').join('')

      // Configuring AWS S3 object
      await AWS.config.update({
        accessKeyId: config.get('aws.s3.access_key_id') || null,
        secretAccessKey: config.get('aws.s3.secret_access_key') || null,
        region: process.env.AWS_REGION || config.get('aws.s3.region')
      })

      const bucketPath = `${name}/${fileName}`
      const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

      await s3FetchAndDelete(s3Bucket, bucketName, name)
      storedImagePath = await s3FileUpload(s3Bucket, bucketPath, file, bucketName)
      if (storedImagePath) {
        const newSponsor = await AdSponsorModel.create(
          {
            name,
            redirectUrl,
            enabled,
            imageUrl: storedImagePath.Location
          },
          {
            transaction: sequelizeTransaction
          })

        return newSponsor.toJSON()
      } else {
        return this.addError('FileUploadFailedErrorType', 'File upload failed')
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something went wrong')
    }
  }
}
