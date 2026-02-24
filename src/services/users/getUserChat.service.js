import ServiceBase from '../../libs/serviceBase'

export default class GetUserChatService extends ServiceBase {
  async run () {
    const {
      dbModels: {
        Chat: ChatModel,
        User: UserModel
      },
      sequelizeTransaction
    } = this.context

    const { hostId: userId, limit, offset } = this.args

    const userExists = await UserModel.count({
      where: { id: userId }
    })
    if (userExists === 0) {
      return this.addError('InvalidHostErrorType')
    }

    const chatDetails = await ChatModel.findAndCountAll({
      where: { userId },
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
