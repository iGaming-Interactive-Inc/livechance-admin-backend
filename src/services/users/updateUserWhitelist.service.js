import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import { publishUserWhitelistFromUser } from '../iBankroll/publishUserWhitelist.service'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'string' },
    whitelisted: { type: 'boolean' }
  },
  required: ['userId', 'whitelisted']
}

const constraints = ajv.compile(schema)

export default class UpdateUserWhitelistService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { User: UserModel },
      sequelizeTransaction
    } = this.context

    const { userId, whitelisted } = this.args

    const user = await UserModel.findByPk(userId, { transaction: sequelizeTransaction })

    if (!user) {
      return this.addError('UserNotExistsErrorType', `userId: ${userId}`)
    }

    await user.update(
      { whitelisted },
      { individualHooks: true, transaction: sequelizeTransaction }
    )

    await publishUserWhitelistFromUser(user, 'update')

    return { whitelisted: user.whitelisted, message: 'User whitelist updated successfully' }
  }
}
