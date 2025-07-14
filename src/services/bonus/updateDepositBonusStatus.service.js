import ajv from '../../libs/ajv'
import { BONUS_TYPES } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    depositBonusStatus: { type: 'boolean' },
    depositBonusId: { type: 'string' }
  },
  required: ['depositBonusStatus', 'depositBonusId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating deposit bonus status
 * @export
 * @class UpdateDepositBonusStatus
 * @extends {ServiceBase}
 */
export default class UpdateDepositBonusStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    const { depositBonusStatus, depositBonusId } = this.args

    const depositBonus = await BonusModel.update({
      active: depositBonusStatus
    }, {
      where: { id: depositBonusId, bonusType: BONUS_TYPES.DEPOSIT },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!depositBonus) {
      return this.addError('DepositBonusNotExistsErrorType')
    }

    return { message: 'Deposit Bonus Status updated' }
  }
}
