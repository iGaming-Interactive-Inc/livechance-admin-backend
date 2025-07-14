import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    status: { type: 'boolean' },
    bonusId: { type: 'string' }
  },
  required: ['status', 'bonusId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating freespins bonus status
 * @export
 * @class UpdateBonusStatus
 * @extends {ServiceBase}
 */
export default class UpdateBonusStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    const { status, bonusId } = this.args

    const updateStatus = await BonusModel.update({
      active: status
    }, {
      where: { id: bonusId },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!updateStatus) {
      return this.addError('BonusNotExistsErrorType')
    }

    return { message: 'Bonus Status updated' }
  }
}
