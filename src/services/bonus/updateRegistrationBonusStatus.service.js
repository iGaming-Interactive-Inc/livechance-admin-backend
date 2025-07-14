import ajv from '../../libs/ajv'
import { BONUS_TYPES } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    registrationBonusStatus: { type: 'boolean' },
    registrationBonusId: { type: 'string' }
  },
  required: ['registrationBonusStatus', 'registrationBonusId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating registration bonus status
 * @export
 * @class UpdateRegistrationBonusStatus
 * @extends {ServiceBase}
 */
export default class UpdateRegistrationBonusStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    const { registrationBonusId, registrationBonusStatus } = this.args

    const registrationBonus = await BonusModel.update({
      active: registrationBonusStatus
    }, {
      where: { id: registrationBonusId, bonusType: BONUS_TYPES.REGISTRATION },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!registrationBonus) {
      return this.addError('RegistrationBonusNotExistsErrorType')
    }

    return { message: 'Registration Bonus Status updated' }
  }
}
