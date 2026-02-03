import _ from 'lodash'
import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FileUpload } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    imageFile: { type: 'array' },
    redirectUrl: { type: 'string' },
    bannerType: { type: 'string' },
    order: { type: 'string' },
    enabled: { type: 'string' },
    isMobile: { type: 'string' },
    mobileImageFile: { type: 'array' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating banner
 * @export
 * @class UpdateBannerService
 * @extends {ServiceBase}
 */
export default class UpdateBannerService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Banner: BannerModel },
      sequelizeTransaction
    } = this.context

    const { id: bannerId } = this.args

    const banner = await BannerModel.findOne({
      where: { id: bannerId },
      transaction: sequelizeTransaction
    })

    if (!banner) {
      return this.addError('BannerNotExistsErrorType')
    }

    const bannerObj = {
      name: this.args.name,
      redirectUrl: this.args.redirectUrl,
      bannerType: this.args.bannerType,
      order: this.args.order,
      enabled: this.args.enabled,
      isMobile: this.args.isMobile
    }

    const files = [
      this.args.imageFile?.[0],
      this.args.mobileImageFile?.[0]
    ]

    if (files) {
      const bucketName = config.get('aws.s3.bucket_name')

      const uploadPromises = []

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

      bannerObj.imageUrl = storedImagesPath[0] && storedImagesPath[0]?.Location
      bannerObj.mobileImageUrl = storedImagesPath[1] && storedImagesPath[1]?.Location
    }

    const data = _.omitBy(bannerObj, _.isNil)
    await BannerModel.update(data,
      {
        where: { id: bannerId },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )

    return { message: 'Banner updated' }
  }
}
