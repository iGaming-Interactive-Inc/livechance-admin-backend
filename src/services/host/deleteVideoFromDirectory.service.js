import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'number' }
  },
  required: ['id']
}

const constraints = ajv.compile(schema)

export default class DeleteVideoFromDirectoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { VideoStreamAssets: VideoStreamAssetsModel },
      sequelizeTransaction
    } = this.context
    const { id } = this.args

    const video = await VideoStreamAssetsModel.findOne({ where: { id } })
    if (!video) {
      return this.addError('NotFoundErrorType', 'Video not found')
    }

    await VideoStreamAssetsModel.destroy(
      { where: { id } },
      { transaction: sequelizeTransaction }
    )

    return {
      id,
      message: 'Video deleted successfully'
    }
  }
}
