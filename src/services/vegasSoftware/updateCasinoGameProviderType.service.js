import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import { providerType as PROVIDER_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    providerTypeId: { type: 'integer' }
  },
  required: ['gameId', 'providerTypeId']
}

const constraints = ajv.compile(schema)

export default class UpdateCasinoGameProviderTypeService extends ServiceBase {
  get constraints () { return constraints }

  async run () {
    const { dbModels: { CasinoGame } } = this.context
    const { gameId, providerTypeId } = this.args

    const game = await CasinoGame.findByPk(gameId)
    if (!game) {
      return this.addError('GameNotFoundErrorType', `Casino game with ID: ${gameId} not found`)
    }

    const exists = PROVIDER_TYPES.some(pt => pt.id === providerTypeId)
    if (!exists) {
      return this.addError('ProviderTypeNotFoundErrorType', `ProviderType with ID: ${providerTypeId} not found in constants`)
    }

    const updated = await CasinoGame.update({
      providerTypeId
    }, {
      where: { id: gameId },
      individualHooks: true,
      transaction: this.context.sequelizeTransaction
    })

    if (!updated) {
      return this.addError('CasinoGameUpdateFailErrorType', `Failed to update providerType for gameId: ${gameId}`)
    }

    return {
      message: 'Casino game providerType updated successfully',
      gameId,
      providerTypeId
    }
  }
}
