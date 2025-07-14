import ServiceBase from '../../libs/serviceBase'

export default class GetUserChatService extends ServiceBase {
  async run () {
    const {
      dbModels: {
        Chat: ChatModel,
        Host: HostModel
      },
      sequelizeTransaction
    } = this.context

    const { hostId, limit, offset } = this.args

    const hostExist = await HostModel.count({
      where: { id: hostId }
    })
    if (hostExist === 0) {
      return this.addError('InvalidHostErrorType')
    }

    const chatDetails = await ChatModel.findAndCountAll({
      where: { hostId },
      limit: limit || 10,
      offset: offset || 0,
      order: [['createdAt', 'DESC']],
      raw: true,
      transaction: sequelizeTransaction
    })

    if (!chatDetails) this.addError('ChatNotFoundErrorType')
    else return chatDetails
  }
}
