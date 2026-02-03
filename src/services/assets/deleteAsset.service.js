import AWS from 'aws-sdk'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FetchAndDelete } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    assetId: { type: 'string' }
  },
  required: ['assetId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to delete asset
 * @export
 * @class DeleteAssetService
 * @extends {ServiceBase}
 */
export default class DeleteAssetService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Asset: AssetModel },
      sequelizeTransaction
    } = this.context

    const { assetId } = this.args

    const asset = await AssetModel.findOne({
      where: { id: assetId },
      transaction: sequelizeTransaction
    })

    if (!asset) {
      return this.addError('AssetNotExistsErrorType', `assetId: ${assetId}`)
    }

    const bucketName = config.get('aws.s3.bucket_name')

    try {
      // Configuring AWS S3 object
      await AWS.config.update({
        accessKeyId: config.get('aws.s3.access_key_id') || null,
        secretAccessKey: config.get('aws.s3.secret_access_key') || null,
        region: process.env.AWS_REGION || config.get('aws.s3.region')
      })

      const imageFileName = asset.url.split('/').at(-1).split('.')[0]
      const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

      await s3FetchAndDelete(s3Bucket, bucketName, imageFileName)

      await AssetModel.destroy({
        where: { id: assetId },
        transaction: sequelizeTransaction
      })

      return {
        message: 'Asset Deleted Successfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
