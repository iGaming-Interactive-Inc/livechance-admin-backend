import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    casinoGameStatus: { type: 'boolean' },
    casinoGameId: { type: 'string' }
  },
  required: ['casinoGameStatus', 'casinoGameId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating casino game status
 * @export
 * @class UpdateCasinoGameStatusService
 * @extends {ServiceBase}
 */
export default class UpdateCasinoGameStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { CasinoGame: CasinoGameModel },
      sequelizeTransaction
    } = this.context

    const { casinoGameStatus, casinoGameId } = this.args

    const casinoGame = await CasinoGameModel.update({
      status: casinoGameStatus
    }, {
      where: { id: casinoGameId },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!casinoGame) {
      return this.addError('CasinoGameNotExistsErrorType', `casinoGameId: ${casinoGameId}`)
    }

    return { message: 'casino game status updated' }
  }
}
