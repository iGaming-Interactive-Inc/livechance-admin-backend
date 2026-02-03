import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import config from '../../configs/app.config'
import ServiceBase from '../../libs/serviceBase'
import { s3FetchAndDelete, s3FileUpload } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    categoryId: { type: 'string' },
    imageFile: { type: 'object' }
  }
}

const constraints = ajv.compile(schema)

export default class UploadCategoryImagesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { GameCategory: GameCategoryModel },
      sequelizeTransaction
    } = this.context

    const { categoryId, imageFile } = this.args
    let imageUrl = null

    try {
      const categoryDetails = await GameCategoryModel.findOne({
        where: { id: categoryId },
        transaction: sequelizeTransaction
      })

      if (!categoryDetails) return this.addError('SomethingWentWrongErrorType')

      const bucketName = config.get('aws.s3.bucket_name')

      let storedImagePath = {}
      const originalName = imageFile.originalname.split('.')[0]
      let fileName = `casino_category_images/${originalName}_${uuid()}.${imageFile.mimetype.split('/')[1]}`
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
        imageUrl = storedImagePath.Location
      } else {
        return this.addError('FileUploadFailedErrorType', 'File upload failed')
      }

      categoryDetails.image = imageUrl
      await categoryDetails.save({ transaction: sequelizeTransaction })

      return { message: 'Game Category Image Uploaded Successfully' }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something went wrong')
    }
  }
}
