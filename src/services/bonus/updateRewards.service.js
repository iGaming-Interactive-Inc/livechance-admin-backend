import _ from 'lodash'
// import AWS from 'aws-sdk'
// import { v4 as uuid } from 'uuid'
// import ajv from '../../libs/ajv'
// import config from '../../configs/app.config'
import ServiceBase from '../../libs/serviceBase'
// import { s3FetchAndDelete, s3FileUpload } from '../../utils/s3.utils'

// const schema = {
//   type: 'object',
//   properties: {
//     bonusId: { type: 'string' },
//     type: { type: 'string' },
//     title: { type: 'string' },
//     termsAndConditions: { type: 'string' },
//     description: { type: 'string' },
//     daysToClear: { type: 'number' },
//     active: { type: 'string' },
//     percentage: { type: 'string' },
//     imageFile: { type: 'string' },
//     splitDays: { type: 'number' },
//     directCreditPercent: { type: 'number' },
//     splitCreditPercent: { type: 'number' },
//     visibleInPromotions: { type: 'string' },
//     claimedCount: { type: 'number' },
//     minDeposit: { type: 'number' },
//     referralBonusAmount: { type: 'number' }
//   }
// }

// const constraints = ajv.compile(schema)
export default class UpdateRewardsService extends ServiceBase {
  // get constraints () {
  //   return constraints
  // }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction,
      auth: { adminId }
    } = this.context

    const { bonusId, title, type, daysToClear, claimedCount, active, termsAndConditions, description, visibleInPromotions, directCreditPercent } = this.args
    // const { imageFile, bonusId, title, type, splitDays, directCreditPercent, splitCreditPercent, daysToClear, percentage, claimedCount, active, termsAndConditions, description, visibleInPromotions, minDeposit, referralBonusAmount } = this.args

    try {
      const checkBonusExist = await BonusModel.findOne({
        where: { id: bonusId, bonusType: type },
        transaction: sequelizeTransaction
      })
      if (!checkBonusExist) return this.addError('BonusNotExixtsErrorType')

      const updateBonusObj = {
        promotionTitle: title,
        termsAndConditions,
        description,
        actioneeId: adminId,
        directCreditPercent,
        // bonusPercent: percentage ? JSON.parse(percentage) : null,
        active,
        // splitDays,
        // directCreditPercent,
        // splitCreditPercent,
        claimedCount,
        visibleInPromotions,
        daysToClear
        // minDeposit,
        // referralBonusAmount
      }

      // if (imageFile) {
      //   const bucketName = config.get('aws.s3.bucket_name')
      //   // Configuring AWS S3 object
      //   await AWS.config.update({
      //     accessKeyId: config.get('aws.s3.access_key_id') || null,
      //     secretAccessKey: config.get('aws.s3.secret_access_key') || null,
      //     region: config.get('aws.s3.region')
      //   })

      //   let storedImagePath = {}
      //   const originalName = imageFile.originalname.split('.')[0]
      //   let fileName = `${originalName}_${uuid()}.${imageFile.mimetype.split('/')[1]}`
      //   fileName = fileName.split(' ').join('')
      //   const bucketPath = `imageFile/${fileName}`
      //   const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })
      //   storedImagePath = await s3FileUpload(s3Bucket, bucketPath, imageFile, bucketName)
      //   if (storedImagePath) {
      //     updateBonusObj.imageUrl = storedImagePath.Location
      //     if (checkBonusExist.imageUrl) {
      //       let deleteImageName = (checkBonusExist.imageUrl).split('/').at(-1).split('.')[0]
      //       deleteImageName = `imageFile/${deleteImageName}`
      //       await s3FetchAndDelete(s3Bucket, bucketName, deleteImageName)
      //     }
      //   } else {
      //     return this.addError('FileUploadFailedErrorType', 'File upload failed')
      //   }
      // }

      const data = _.omitBy(updateBonusObj, _.isNil)

      await BonusModel.update(data, {
        where: { id: bonusId, bonusType: type },
        transaction: sequelizeTransaction
      })

      return { message: 'Bonus Updated Successfully' }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something went wrong')
    }
  }
}
