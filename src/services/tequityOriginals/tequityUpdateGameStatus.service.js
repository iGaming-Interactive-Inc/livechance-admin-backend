import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

/**
 * Tequity Originals Update Game Status Service
 *
 * Updates game status (enable/disable)
 */

const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'number' },
    status: { type: 'boolean' }
  },
  required: ['gameId', 'status']
}

const constraints = ajv.compile(schema)

export default class TequityUpdateGameStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      console.log('[Tequity] Updating game status...')

      const {
        dbModels: {
          CasinoGame: CasinoGameModel
        },
        sequelizeTransaction
      } = this.context

      const {
        gameId,
        status
      } = this.args

      // Find game
      const game = await CasinoGameModel.findByPk(gameId, {
        transaction: sequelizeTransaction
      })

      if (!game) {
        return this.addError('GameNotFoundError', 'Game not found')
      }

      // Update status
      await game.update(
        { status: status ? 1 : 0 },
        { transaction: sequelizeTransaction }
      )

      console.log(`[Tequity] Game status updated: ${game.gameName}`)

      return {
        message: 'Game status updated successfully',
        game: game
      }
    } catch (error) {
      console.error('[Tequity] Error in UpdateGameStatusService:', error)
      return this.addError('UpdateGameStatusError', error.message)
    }
  }
}
