import _ from 'lodash'
import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FetchAndDelete, s3FileUpload } from '../../utils/s3.utils'
import { BONUS_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    bonusId: { type: 'string' },
    gameIds: { type: 'string' },
    freeSpinQuantity: { type: 'string' },
    maxFreeSpinBetAmount: { type: 'string' },
    maxFreeSpinWinAmount: { type: 'string' },
    title: { type: 'string' },
    termsAndConditions: { type: 'string' },
    description: { type: 'string' },
    daysToClear: { type: 'string' },
    active: { type: 'string' },
    imageFile: { type: 'string' },
    wageringMultiplier: { type: 'string' },
    validFrom: { type: 'string' },
    validUpto: { type: 'string' },
    visibleInPromotion: { type: 'string' },
    claimedCount: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class UpdateFreeSpinsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction,
      auth: { adminId }
    } = this.context

    const { imageFile, bonusId, gameIds, maxFreeSpinBetAmount, maxFreeSpinWinAmount, freeSpinQuantity, validFrom, validUpto, title, claimedCount, active, termsAndConditions, description, daysToClear, wageringMultiplier, visibleInPromotion } = this.args

    try {
      const checkBonusExist = await BonusModel.findOne({
        where: { id: bonusId, bonusType: BONUS_TYPES.FREESPINS },
        transaction: sequelizeTransaction
      })
      if (!checkBonusExist) return this.addError('BonusNotExixtsErrorType')

      const updateBonusObj = {
        promotionTitle: title,
        termsAndConditions,
        description,
        gameIds: gameIds ? JSON.parse(gameIds) : null,
        active,
        actioneeId: adminId,
        freeSpinQuantity,
        maxFreeSpinBetAmount,
        maxFreeSpinWinAmount,
        validFrom,
        validUpto,
        claimedCount,
        wageringMultiplier,
        visibleInPromotion,
        daysToClear
      }

      if (imageFile) {
        const bucketName = config.get('aws.s3.bucket_name')

        let storedImagePath = {}
        const originalName = imageFile.originalname.split('.')[0]
        let fileName = `bonus/${originalName}_${uuid()}.${imageFile.mimetype.split('/')[1]}`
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
          updateBonusObj.imageUrl = storedImagePath.Location
        } else {
          return this.addError('FileUploadFailedErrorType', 'File upload failed')
        }
      }

      const data = _.omitBy(updateBonusObj, _.isNil)

      await BonusModel.update(data, {
        where: { id: bonusId, bonusType: BONUS_TYPES.FREESPINS },
        transaction: sequelizeTransaction
      })

      return { message: 'Freespins Bonus Updated Successfully' }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something went wrong')
    }
  }
}
