import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

export default class ListVideoService extends ServiceBase {
  async run () {
    const {
      dbModels: { LiveStreamMetadata: LiveStreamModel }
    } = this.context
    const liveStreams = await LiveStreamModel.findAndCountAll({
      where: {
        userId: this.args.userId,
        isLiveStreamActive: true,
        defaultStreamUrl: {
          [Op.ne]: null
        }

      },
      order: [['createdAt', 'DESC']],
      limit: 1
    })

    return liveStreams
  }
}
