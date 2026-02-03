import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FetchAndDelete, s3FileUpload } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    imageFile: { type: 'object' },
    alt: { type: 'object' },
    title: { type: 'object' }
  },
  required: ['imageFile']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new asset
 * @export
 * @class CreateAssetService
 * @extends {ServiceBase}
 */
export default class CreateAssetService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Asset: AssetModel },
      sequelizeTransaction
    } = this.context

    const imageFile = this.args.imageFile
    const { size } = imageFile
    const mime = imageFile.mimetype.split('/')[1]
    const assetObj = { mime, size }

    const bucketName = config.get('aws.s3.bucket_name')

    try {
      let storedImagePath = {}
      const originalName = imageFile.originalname.split('.')[0]
      let fileName = `${originalName}_${uuid()}.${imageFile.mimetype.split('/')[1]}`
      fileName = fileName.split(' ').join('')

      // Configuring AWS S3 object
      await AWS.config.update({
        accessKeyId: config.get('aws.s3.access_key_id') || null,
        secretAccessKey: config.get('aws.s3.secret_access_key') || null,
        region: process.env.AWS_REGION || config.get('aws.s3.region')
      })

      const bucketPath = fileName
      const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

      await s3FetchAndDelete(s3Bucket, bucketName, bucketPath)
      storedImagePath = await s3FileUpload(s3Bucket, bucketPath, imageFile, bucketName)
      if (storedImagePath) {
        assetObj.url = storedImagePath.Location

        const newAsset = await AssetModel.create(assetObj, {
          transaction: sequelizeTransaction
        })

        return {
          message: 'Asset Created Successfully',
          asset: newAsset.toJSON()
        }
      } else {
        return this.addError('FileUploadFailedErrorType', 'File upload failed')
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
