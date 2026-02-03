import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FileUpload } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    imageFile: { type: 'array' },
    redirectUrl: { type: 'string' },
    bannerType: { type: 'string' },
    order: { type: 'string' },
    enabled: { type: 'string' },
    isMobile: { type: 'string' },
    mobileImageFile: { type: 'array' }
  },
  required: ['name', 'redirectUrl', 'bannerType', 'enabled']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new banner
 * @export
 * @class CreateBannerService
 * @extends {ServiceBase}
 */
export default class CreateBannerService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Banner: BannerModel
      },
      sequelizeTransaction
    } = this.context

    const files = [
      this.args.imageFile?.[0],
      this.args.mobileImageFile?.[0]
    ]
    const bucketName = config.get('aws.s3.bucket_name')

    const uploadPromises = []

    try {
      // Configuring AWS S3 object
      await AWS.config.update({
        accessKeyId: config.get('aws.s3.access_key_id') || null,
        secretAccessKey: config.get('aws.s3.secret_access_key') || null,
        region: process.env.AWS_REGION || config.get('aws.s3.region')
      })

      files.forEach(file => {
        if (file) {
          const originalName = file.originalname.split('.')[0]
          let fileName = `banner_images/${originalName}_${uuid()}.${file.mimetype.split('/')[1]}`
          fileName = fileName.split(' ').join('')

          const bucketPath = fileName
          const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

          uploadPromises.push(s3FileUpload(s3Bucket, bucketPath, file, bucketName))
        } else {
          uploadPromises.push(null)
        }
      })

      const storedImagesPath = await Promise.all(uploadPromises)

      const bannerObj = {
        name: this.args.name,
        redirectUrl: this.args.redirectUrl,
        bannerType: this.args.bannerType,
        order: this.args.order,
        enabled: this.args.enabled,
        isMobile: this.args.isMobile,
        imageUrl: storedImagesPath[0] && storedImagesPath[0]?.Location,
        mobileImageUrl: storedImagesPath[1] && storedImagesPath[1]?.Location
      }

      const newBanner = await BannerModel.create(bannerObj, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'Banner Created Successfully',
        banner: newBanner.toJSON()
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
