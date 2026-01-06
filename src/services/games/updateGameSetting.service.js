import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

/**
 * Input validation schema for updating game settings
 * Validates multi-currency betting limits and game odds configuration
 *
 * @type {Object}
 * @property {string} gameId - Game identifier (required)
 * @property {Object} minBet - Minimum bet amounts per currency (e.g., {USD: "1", GC: "1"})
 * @property {Object} maxBet - Maximum bet amounts per currency
 * @property {Object} maxProfit - Maximum profit amounts per currency
 * @property {number} houseEdge - House edge percentage
 * @property {number} minOdds - Minimum odds multiplier
 * @property {number} maxOdds - Maximum odds multiplier
 * @property {number} minAutoRate - Minimum auto betting rate
 * @property {number} tipHouseEdge - House edge for tips (optional)
 * @property {number} maxNumberOfAutoBets - Maximum consecutive auto bets allowed
 *
 * Currency codes must be uppercase (USD, GC, SC, etc.)
 */
const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    minBet: {
      type: 'object',
      // Accept any property matching uppercase currency codes (USD, GC, SC, etc.)
      patternProperties: {
        '^[A-Z]+$': { type: 'string' }
      },
      additionalProperties: false
    },
    maxBet: {
      type: 'object',
      patternProperties: {
        '^[A-Z]+$': { type: 'string' }
      },
      additionalProperties: false
    },
    maxProfit: {
      type: 'object',
      patternProperties: {
        '^[A-Z]+$': { type: 'string' }
      },
      additionalProperties: false
    },
    houseEdge: { type: 'number' },
    minOdds: { type: 'number' },
    tipHouseEdge: { type: 'number' },
    maxOdds: { type: 'number' },
    minAutoRate: { type: 'number' },
    maxNumberOfAutoBets: { type: 'number' }
  },
  // Allow extra fields in request body that aren't in schema
  additionalProperties: true
}

const constraints = ajv.compile(schema)

/**
 * Service to update game settings for a specific game
 * Handles multi-currency betting limits, odds configuration, and game parameters
 *
 * @export
 * @class UpdateGameSettingService
 * @extends {ServiceBase}
 *
 * @example
 * const result = await UpdateGameSettingService.execute(
 *   {
 *     gameId: '5',
 *     minBet: { USD: '1', GC: '1', SC: '1' },
 *     maxBet: { USD: '100', GC: '100', SC: '100' },
 *     maxProfit: { USD: '500', GC: '500', SC: '500' },
 *     minOdds: 1,
 *     maxOdds: 36,
 *     minAutoRate: 0,
 *     houseEdge: 4,
 *     tipHouseEdge: 1
 *   },
 *   context
 * )
 * // Returns: { gameSetting: {...}, message: 'Game setting updated successfully' }
 */
export default class UpdateGameSettingService extends ServiceBase {
  /**
   * Returns the AJV compiled validator for input constraints
   * @returns {Function} Compiled AJV validator
   */
  get constraints () {
    return constraints
  }

  /**
   * Main execution method that updates game settings
   *
   * Process Flow:
   * 1. Extract gameId from request to identify which game to update
   * 2. Build game object with all updatable fields from request
   * 3. Execute UPDATE query on GameSetting table filtered by gameId
   * 4. Check if any rows were affected (game found and updated)
   * 5. If no rows affected, return error (game setting not found)
   * 6. If successful, fetch the updated record from database
   * 7. Return updated game setting with success message
   *
   * Note: individualHooks=true ensures Sequelize hooks are triggered per record
   * This allows any custom logic in beforeUpdate/afterUpdate hooks to execute
   *
   * @async
   * @returns {Promise<{gameSetting: Object, message: string}>} Updated game setting
   */
  async run () {
    const {
      dbModels: { GameSetting: GameSettingModel },
      sequelizeTransaction
    } = this.context

    // Build the object containing all fields to update
    // This extracts only the updatable fields from the request
    const gameObj = {
      minBet: this.args.minBet,                           // Min bet per currency
      maxBet: this.args.maxBet,                           // Max bet per currency
      maxProfit: this.args.maxProfit,                     // Max profit per currency
      houseEdge: this.args.houseEdge,                     // House edge percentage
      minOdds: this.args.minOdds,                         // Minimum odds multiplier
      maxOdds: this.args.maxOdds,                         // Maximum odds multiplier
      minAutoRate: this.args.minAutoRate,                 // Min auto rate
      maxNumberOfAutoBets: this.args.maxNumberOfAutoBets, // Max auto bets
      tipHouseEdge: this.args.tipHouseEdge                // Tip house edge
    }

    // Execute UPDATE query for the specified gameId
    // Returns [affectedCount, affectedRows] - we need the first element
    const [affectedCount] = await GameSettingModel.update(gameObj, {
      where: { gameId: this.args.gameId },    // Update only this game's settings
      individualHooks: true,                  // Run Sequelize hooks for each row
      transaction: sequelizeTransaction       // Use transaction for consistency
    })

    // Validation: Check if any rows were updated
    if (affectedCount === 0) {
      return this.addError(
        'RecordNotFoundErrorType',
        `Game setting not found for gameId: ${this.args.gameId}`
      )
    }

    // Fetch the updated game setting record from database
    // This ensures we return the actual persisted data
    const updatedGameSetting = await GameSettingModel.findOne({
      where: { gameId: this.args.gameId },
      transaction: sequelizeTransaction
    })

    // Return updated game setting with success message
    return {
      gameSetting: updatedGameSetting,
      message: 'Game setting updated successfully'
    }
  }
}
