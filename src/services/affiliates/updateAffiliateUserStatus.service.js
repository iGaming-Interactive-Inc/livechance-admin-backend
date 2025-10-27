import ServiceBase from '../../libs/serviceBase'
import { removeData } from '../../helpers/redis.helpers'
import { getUserTokenCacheKey } from '../../utils/user.utils'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    userStatus: { type: 'boolean' },
    userId: { type: 'string' }
  },
  required: ['userId', 'userStatus']
}

const constraints = ajv.compile(schema)

export default class UpdateAffiliateUserStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { User: UserModel },
      sequelizeTransaction
    } = this.context
    const { userStatus, userId } = this.args

    const user = await UserModel.update(
      { active: userStatus },
      {
        where: { id: userId },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )

    if (!user) {
      return this.addError('UserNotExistsErrorType', `userId: ${userId}`)
    }
    // delete token from redis if user is set to inactive
    if (!userStatus) {
      const cacheTokenKey = getUserTokenCacheKey(userId)
      removeData(cacheTokenKey)
    }
    return { userStatus: user.active, message: 'Affiliate User Status Changed Successfully' }
  }
}
