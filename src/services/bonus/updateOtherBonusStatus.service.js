import ajv from '../../libs/ajv'
import { BONUS_TYPES } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    bonusStatus: { type: 'boolean' },
    bonusId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating other bonus status
 * @export
 * @class UpdateOtherBonusStatus
 * @extends {ServiceBase}
 */
export default class UpdateOtherBonusStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    const { bonusId, bonusStatus } = this.args

    const otherBonus = await BonusModel.update({
      active: bonusStatus
    }, {
      where: { id: bonusId, bonusType: BONUS_TYPES.OTHER },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!otherBonus) {
      return { message: 'Bonus does not exist' }
    }

    return { message: 'Bonus Status Updated' }
  }
}
