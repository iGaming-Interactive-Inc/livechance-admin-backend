import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

/**
 * Input validation schema for game setting details query
 * @type {Object}
 * @property {string} gameId - Required game identifier
 */
const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Service to fetch detailed settings for a specific game
 * Retrieves all configuration options (betting limits, odds, etc.) for a single game
 *
 * @export
 * @class GetGameSettingDetailsService
 * @extends {ServiceBase}
 *
 * @example
 * const result = await GetGameSettingDetailsService.execute(
 *   { gameId: '5' },
 *   context
 * )
 * // Returns: { gameSetting: { minBet, maxBet, maxProfit, ... } }
 */
export default class GetGameSettingDetailsService extends ServiceBase {
  /**
   * Returns the AJV compiled validator for input constraints
   * @returns {Function} Compiled AJV validator
   */
  get constraints () {
    return constraints
  }

  /**
   * Main execution method that retrieves game setting details
   *
   * Process Flow:
   * 1. Extract gameId from request arguments
   * 2. Query single GameSetting record by gameId
   * 3. Eagerly load related Game details (only name attribute)
   * 4. Convert Sequelize instance to plain JSON object
   * 5. Return complete game setting configuration
   *
   * @async
   * @returns {Promise<{gameSetting: Object}>} Complete game setting with details
   */
  async run () {
    const {
      dbModels: {
        GameSetting: GameSettingModel,
        Game: GameModel
      },
      sequelizeTransaction
    } = this.context

    // Extract the specific game ID to fetch
    const { gameId } = this.args

    // Query for a single game setting by ID with related game information
    const gameSetting = await GameSettingModel.findOne({
      where: { gameId },
      include: { model: GameModel, as: 'gameDetails', attributes: ['name'] },
      transaction: sequelizeTransaction
    })

    // Convert Sequelize model to plain JSON for API response
    return { gameSetting: gameSetting.toJSON() }
  }
}
