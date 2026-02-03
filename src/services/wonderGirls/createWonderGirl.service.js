import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FileUpload } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    files: { type: 'array' }
  },
  required: ['files']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new wonder girl image
 * @export
 * @class CreateWonderGirlService
 * @extends {ServiceBase}
 */
export default class CreateWonderGirlService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        WonderGirl: WonderGirlModel
      },
      sequelizeTransaction
    } = this.context

    const files = this.args.files

    if (files.length > 5) {
      return this.addError('FileLimitIsCrossedErrorType')
    }

    const bucketName = config.get('aws.s3.bucket_name')

    const uploadPromises = []
    const data = []

    try {
      // Configuring AWS S3 object
      await AWS.config.update({
        accessKeyId: config.get('aws.s3.access_key_id') || null,
        secretAccessKey: config.get('aws.s3.secret_access_key') || null,
        region: process.env.AWS_REGION || config.get('aws.s3.region')
      })

      files.forEach(file => {
        const originalName = file.originalname.split('.')[0]
        let fileName = `wonder_girls_images/${originalName}_${uuid()}.${file.mimetype.split('/')[1]}`
        fileName = fileName.split(' ').join('')

        const bucketPath = fileName
        const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

        uploadPromises.push(s3FileUpload(s3Bucket, bucketPath, file, bucketName))
        data.push({ name: originalName, enabled: true, imageUrl: 'null' })
      })

      const storedImagesPaths = await Promise.all(uploadPromises)

      let i = 0
      storedImagesPaths.forEach(storedImagesPath => {
        data[i].imageUrl = storedImagesPath?.Location
        i++
      })

      await WonderGirlModel.bulkCreate(data, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'Wonder Girls Created Successfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
