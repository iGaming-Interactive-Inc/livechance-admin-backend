import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {}
}

const constraints = ajv.compile(schema)

export default class ListVideoFromDirectoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { VideoStreamAssets: VideoStreamAssetsModel }
    } = this.context

    const videos = await VideoStreamAssetsModel.findAll({
      attributes: ['id', 'streamName', 'streamingUrl', 'cloudFrontUrl', 'createdAt']
    })

    return {
      videos,
      count: videos.length,
      message: 'Video list fetched successfully'
    }
  }
}
