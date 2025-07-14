import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    providerId: { type: 'string' },
    status: { type: 'boolean' }
  },
  required: ['status', 'providerId']
}

const constraints = ajv.compile(schema)

/**
 * Service for the update provider status
 * @export
 * @class UpdateProviderStatusService
 * @extends {ServiceBase}
 */
export default class UpdateProviderStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { GameProvider: GameProviderModel },
      sequelizeTransaction
    } = this.context

    const { status, providerId } = this.args

    const provider = await GameProviderModel.update({
      status
    }, {
      where: { id: providerId },
      transaction: sequelizeTransaction
    })

    if (!provider) {
      return this.addError('ProviderStatusUpdateFailErrorType', `providerId: ${providerId}`)
    }

    return { message: 'Casino Provider status updated successfully' }
  }
}
