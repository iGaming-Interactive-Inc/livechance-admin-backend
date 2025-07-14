import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    bonusId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show bonus details
 * @export
 * @class BonusDetailsService
 * @extends {ServiceBase}
 */
export default class BonusDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    const { bonusId } = this.args

    const bonus = await BonusModel.findOne({
      where: { id: bonusId },
      transaction: sequelizeTransaction
    })
    return { bonus: bonus.toJSON() }
  }
}
