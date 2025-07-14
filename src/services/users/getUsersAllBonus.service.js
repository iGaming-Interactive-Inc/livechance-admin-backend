import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'string' },
    limit: { type: 'string' },
    offset: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show user bonus details
 * @export
 * @class GetAllUserBonusService
 * @extends {ServiceBase}
 */
export default class GetAllUserBonusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { UserBonus: UserBonusModel, Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    const { userId, limit, offset } = this.args

    try {
      const userbonusDetails = await UserBonusModel.findAndCountAll({
        where: { userId },
        include:
        [{
          model: BonusModel,
          required: false,
          as: 'bonus'
        }],
        limit,
        offset,
        transaction: sequelizeTransaction
      })

      return userbonusDetails
    } catch (error) {
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
