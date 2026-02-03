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
    imageFile: { type: 'object' },
    gameId: { type: 'string' },
    enabled: { type: 'string' }
  },
  required: ['name', 'imageFile', 'enabled', 'gameId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new game image
 * @export
 * @class CreateGameImageService
 * @extends {ServiceBase}
 */
export default class CreateGameImageService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        GameImage: GameImageModel
      },
      sequelizeTransaction
    } = this.context

    const gameImageObj = {
      name: this.args.name,
      enabled: this.args.enabled,
      gameId: this.args.gameId
    }

    const imageFile = this.args.imageFile
    const bucketName = config.get('aws.s3.bucket_name')

    try {
      let storedImagePath = {}
      const originalName = imageFile.originalname.split('.')[0]
      let fileName = `game_images/${originalName}_${uuid()}.${imageFile.mimetype.split('/')[1]}`
      fileName = fileName.split(' ').join('')

      // Configuring AWS S3 object
      await AWS.config.update({
        accessKeyId: config.get('aws.s3.access_key_id') || null,
        secretAccessKey: config.get('aws.s3.secret_access_key') || null,
        region: process.env.AWS_REGION || config.get('aws.s3.region')
      })

      const bucketPath = `${fileName}`
      const s3Bucket = new AWS.S3({ params: { Bucket: bucketName } })

      storedImagePath = await s3FileUpload(s3Bucket, bucketPath, imageFile, bucketName)
      if (storedImagePath) {
        gameImageObj.imageUrl = storedImagePath.Location

        const newGameImage = await GameImageModel.create(gameImageObj, {
          transaction: sequelizeTransaction
        })

        return {
          message: 'Game Image Created Successfully',
          gameImage: newGameImage.toJSON()
        }
      } else {
        return this.addError('FileUploadFailedErrorType', 'File upload failed')
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
