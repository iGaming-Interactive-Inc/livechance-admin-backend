import AWS from 'aws-sdk'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FetchAndDelete } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    bonusId: { type: 'string' }
  },
  required: ['bonusId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to delete bonus
 * @export
 * @class DeleteDepositBonusService
 * @extends {ServiceBase}
 */
export default class DeleteBonusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    const { bonusId } = this.args

    const bonus = await BonusModel.findOne({
      where: { id: bonusId },
      transaction: sequelizeTransaction
    })

    if (!bonus) {
      return this.addError('BonusNotExixtsErrorType')
    }

    try {
      if (bonus.imageUrl) {
        const bucketName = config.get('aws.s3.bucket_name')

        // Configuring AWS S3 object
        await AWS.config.update({
          accessKeyId: config.get('aws.s3.access_key_id') || null,
          secretAccessKey: config.get('aws.s3.secret_access_key') || null,
          region: process.env.AWS_REGION || config.get('aws.s3.region')
        })

        const imageFileName = bonus.imageUrl.split('/').at(-1).split('.')[0]
        const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

        await s3FetchAndDelete(s3Bucket, bucketName, imageFileName)
      }

      await BonusModel.destroy({
        where: { id: bonusId },
        transaction: sequelizeTransaction
      })

      return {
        message: 'Bonus Deleted Successfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
