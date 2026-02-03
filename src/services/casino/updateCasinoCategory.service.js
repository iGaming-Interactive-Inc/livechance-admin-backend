import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FetchAndDelete, s3FileUpload } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    categoryId: { type: 'string' },
    gameCategory: { type: 'string' },
    imageFile: { type: 'object' },
    sortOrder: { type: 'string' },
    isVisible: { type: 'string' },
    status: { type: 'string' },
    type: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to update new casino category
 * @export
 * @class UpdateCasinoCategoryService
 * @extends {ServiceBase}
 */
export default class UpdateCasinoCategoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        GameCategory: GameCategoryModel
      },
      sequelizeTransaction
    } = this.context

    const { categoryId, imageFile, gameCategory, status, sortOrder, isVisible, type } = this.args

    const categoryObj = {
      isVisible,
      gameCategory,
      sortOrder,
      status,
      type
    }

    let imageUrl = null
    const bucketName = config.get('aws.s3.bucket_name')

    try {
      const checkCategoryExist = await GameCategoryModel.findOne({
        where: { id: categoryId },
        transaction: sequelizeTransaction
      })
      if (!checkCategoryExist) return this.addError('CategoryDoesNotExist')

      if (imageFile) {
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
          categoryObj.image = imageUrl
        } else {
          return this.addError('FileUploadFailedErrorType', 'File upload failed')
        }
      }

      await GameCategoryModel.update(categoryObj, {
        where: { id: categoryId },
        transaction: sequelizeTransaction
      })

      return {
        message: 'Category Updated Successfully'
      }
    } catch (e) {
      console.log(e)
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
