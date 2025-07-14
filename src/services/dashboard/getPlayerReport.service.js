import moment from 'moment'
import { Op } from 'sequelize'
import redis from '../../libs/redisClient'
import ServiceBase from '../../libs/serviceBase'
import { USER_TYPES } from '../../libs/constants'
/**
 * Provides service to get registered user
 * @export
 * @class  GetPlayerReportService
 * @extends {ServiceBase}
 */
export default class GetPlayerReportService extends ServiceBase {
  async run () {
    const {
      dbModels: {
        User: UserModel,
        Wallet: WalletModel
      },
      sequelizeTransaction
    } = this.context

    const todayRegistrations = await UserModel.count({
      where: { createdAt: { [Op.between]: [moment().startOf('day'), moment().endOf('day')] } },
      transaction: sequelizeTransaction
    })

    let onlinePlayers = (await redis.client.keys('UserToken*'))
    onlinePlayers = onlinePlayers.map(id => ({ ownerId: id.split('-')[1] }))

    const livePlayerBalance = await WalletModel.sum('amount', {
      where: {
        [Op.or]: onlinePlayers,
        ownerType: USER_TYPES.USER
      },
      transaction: sequelizeTransaction
    })

    return {
      onlinePlayerCount: onlinePlayers.length,
      todayRegistrations,
      livePlayerBalance
    }
  }
}
