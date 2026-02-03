import AWS from 'aws-sdk'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { s3FetchAndDelete, s3FileUpload } from '../../utils/s3.utils'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    file: { type: ['object'] },
    redirectUrl: { type: 'string' },
    enabled: { type: 'string' }
  },
  required: ['id']
}

const constraints = ajv.compile(schema)

export default class UpdateSponsorService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdSponsor: AdSponsorModel },
      sequelizeTransaction
    } = this.context

    const { enabled, name, redirectUrl, file, id: sponsorId } = this.args
    const sponserObj = { enabled, name, redirectUrl }

    if (file) {
      let storedImagePath = {}
      const bucketName = config.get('aws.s3.bucket_name')
      const originalName = file.originalname.split('.')[0]
      let fileName = `${originalName}_${uuid()}.${file.mimetype.split('/')[1]}`
      fileName = fileName.split(' ').join('')

      // Configuring AWS S3 object
      await AWS.config.update({
        accessKeyId: config.get('aws.s3.access_key_id') || null,
        secretAccessKey: config.get('aws.s3.secret_access_key') || null,
        region: process.env.AWS_REGION || config.get('aws.s3.region')
      })

      const bucketPath = `${name}/${fileName}`
      const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

      await s3FetchAndDelete(s3Bucket, bucketName, name)
      storedImagePath = await s3FileUpload(s3Bucket, bucketPath, file, bucketName)
      sponserObj.imageUrl = storedImagePath.Location
    }

    const adSponsor = await AdSponsorModel.update(
      sponserObj,
      {
        where: { id: sponsorId },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )

    if (!adSponsor) {
      return this.addError('SomethingWentWrongErrorType', `AdSponsorId: ${this.args.adSponsorId}`)
    }
    return adSponsor[1][0].dataValues
  }
}
