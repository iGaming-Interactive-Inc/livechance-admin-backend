import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    group: { type: 'object' },
    userId: { type: 'string' }
  },
  required: ['userId', 'group']
}

const constraints = ajv.compile(schema)

export default class AddUserGroupService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { User: UserModel },
      sequelizeTransaction
    } = this.context

    const { group, userId } = this.args
    console.log(this.args)

    const user = await UserModel.update(
      { group },
      {
        where: { id: userId },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )
    console.log(user, 'user')

    if (!user) {
      return this.addError('UserNotExistsErrorType', `userId: ${userId}`)
    }

    return { message: 'User Added To Group Successfully' }
  }
}
