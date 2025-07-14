import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import redis from '../../libs/redisClient'
import ServiceBase from '../../libs/serviceBase'
import { getOnlineUser } from '../../utils/user.utils'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    userId: { type: 'string' },
    userName: { type: 'string' },
    signInIp: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to get logged in user details
 * @export
 * @class  GetOnlineUserService
 * @extends {ServiceBase}
 */
export default class GetOnlineUserService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        User: UserModel,
        Wallet: WalletModel,
        Currency: CurrencyModel
      },
      sequelizeTransaction
    } = this.context

    const { limit, offset, userId, userName, signInIp } = this.args

    const loggedInUsers = await redis.client.keys('UserToken*')

    if (loggedInUsers.length === 0) return { count: 0, rows: [] }

    const userIds = getOnlineUser(loggedInUsers)

    if (userId && !userIds.includes(userId)) return { count: userIds.length, rows: [] }

    const whereCondition = {
      ...((userId)
        ? { id: userId }
        : { id: userIds }
      ),
      ...((userName)
        ? { userName: { [Op.iLike]: `%${userName}%` } }
        : {}),
      ...((signInIp)
        ? { signInIp: { [Op.iLike]: `%${signInIp}%` } }
        : {})
    }

    const filterOnlineUsers = _.omitBy(whereCondition, _.isNil)

    const onlineUsers = await UserModel.findAll({
      where: filterOnlineUsers,
      limit,
      offset,
      order: [
        ['id', 'ASC']
      ],
      include: [{
        model: WalletModel,
        as: 'wallets',
        attributes: ['amount', 'currencyId', 'nonCashAmount'],
        include: [{ model: CurrencyModel, as: 'currency', attributes: ['name', 'code'] }]
      }],
      attributes: ['id', 'userName', 'nickName', 'countryCode', 'email', 'vipLevel', 'createdAt', 'signInIp', 'lastLogin'],
      transaction: sequelizeTransaction
    })

    return { count: loggedInUsers.length, rows: onlineUsers }
  }
}
