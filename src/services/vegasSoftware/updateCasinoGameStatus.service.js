/**
 * Update Casino Game Status Service
 *
 * Purpose:
 * - Enable/disable a casino game by updating its `status` field.
 *
 * Inputs:
 * - `gameId` (string), `status` (boolean).
 *
 * Outputs:
 * - Success: `{ message, gameId, status }`.
 * - Errors: `GameNotFoundErrorType` if game missing, `GameStatusUpdateFailErrorType` if update fails.
 */
import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    status: { type: 'boolean' }
  },
  required: ['gameId', 'status']
}

const constraints = ajv.compile(schema)

/**
 * Service for updating casino game status (enable/disable)
 * @export
 * @class UpdateCasinoGameStatusService
 * @extends {ServiceBase}
 */
export default class UpdateCasinoGameStatusService extends ServiceBase {
  /**
   * AJV constraints for validating `gameId` and `status` inputs.
   */
  get constraints () {
    return constraints
  }

  /**
   * Validate input, ensure game exists, then update status.
   * Uses `individualHooks` to trigger model hooks per-row when applicable.
   * @returns {object} Success payload or a standardized error via `addError`.
   */
  async run () {
    const {
      dbModels: { CasinoGame: CasinoGameModel }
    } = this.context

    const { gameId, status } = this.args

    // Verify game exists before updating
    const game = await CasinoGameModel.findByPk(gameId)
    if (!game) {
      return this.addError('GameNotFoundErrorType', `Casino game with ID: ${gameId} not found`)
    }

    // Update game status with transaction safety and hooks
    const updatedGame = await CasinoGameModel.update({
      status
    }, {
      where: { id: gameId },
      individualHooks: true,
      transaction: this.context.sequelizeTransaction
    })

    if (!updatedGame) {
      return this.addError('GameStatusUpdateFailErrorType', `Failed to update status for gameId: ${gameId}`)
    }

    const statusMessage = status ? 'enabled' : 'disabled'
    return {
      message: `Casino game ${statusMessage} successfully`,
      gameId,
      status
    }
  }
}
