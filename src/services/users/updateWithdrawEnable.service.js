import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'string' },
    isWithdraw: { type: 'boolean' }
  }
}

const constraints = ajv.compile(schema)

export default class ChangeWithdrawStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { User: UserModel },
      sequelizeTransaction
    } = this.context
    const { userId, isWithdraw } = this.args

    try {
      const isWithdrawRequest = await UserModel.update(
        { isWithdrawEnabled: isWithdraw },
        {
          where: { id: userId },
          individualHooks: true,
          transaction: sequelizeTransaction
        }
      )

      return { isWithdrawRequest, message: 'withdraw status enabled sucessfully' }
    } catch (e) {
      console.log(e)
    }
  }
}
