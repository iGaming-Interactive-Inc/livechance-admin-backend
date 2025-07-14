import ServiceBase from '../../libs/serviceBase'

export default class StartStreamService extends ServiceBase {
  async run () {
    const {
      dbModels: { LiveStreamMetadata: LiveStreamModel },
      sequelizeTransaction
    } = this.context
    const { id, status } = this.args
    const stream = await LiveStreamModel.findOne({
      where: { id }
    })
    if (!stream) return this.addError('RecordNotFoundErrorType', 'Stream not found')

    await stream.update({ isLiveStreamActive: status }, { transaction: sequelizeTransaction })

    return {
      message: 'Meeting is updated successfully'
    }
  }
}
