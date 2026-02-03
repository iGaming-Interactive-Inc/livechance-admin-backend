import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FetchAndDelete, s3FileUpload } from '../../utils/s3.utils'
import { Op } from 'sequelize'

const schema = {
  type: 'object',
  properties: {
    gameCategory: { type: 'string' },
    imageFile: { type: 'object' },
    status: { type: 'string' },
    isVisible: { type: 'string' },
    type: { type: 'string' }
  },
  required: ['gameCategory', 'status', 'isVisible']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new casino category
 * @export
 * @class CreateCasinoCategoryService
 * @extends {ServiceBase}
 */
export default class CreateCasinoCategoryService extends ServiceBase {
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

    const { imageFile, gameCategory, status, isVisible, type } = this.args

    let imageUrl
    const bucketName = config.get('aws.s3.bucket_name')

    try {
      const checkCategoryExist = await GameCategoryModel.findOne({
        where: { gameCategory: { [Op.eq]: gameCategory } },
        transaction: sequelizeTransaction
      })
      console.log(checkCategoryExist, 'checkCategoryExist')
      if (checkCategoryExist) {
        return {
          message: 'Category Already Exist',
          category: checkCategoryExist.dataValues
        }
      }
      const count = await GameCategoryModel.count()
      const categoryObj = {
        id: count + 1,
        gameCategory,
        status: status === 'active',
        isVisible,
        sortOrder: count + 1,
        type
      }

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

      const newCategory = await GameCategoryModel.create(categoryObj, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'Category Created Successfully',
        category: newCategory.dataValues
      }
    } catch (e) {
      console.error('Error in CreateCasinoCategoryService:', e)
      this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
