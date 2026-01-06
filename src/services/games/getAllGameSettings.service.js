import ServiceBase from '../../libs/serviceBase'

/**
 * Service to fetch all game settings with associated game details
 * Retrieves complete configuration for every game including betting limits and odds
 *
 * @export
 * @class GetAllGameSettingService
 * @extends {ServiceBase}
 *
 * @example
 * const result = await GetAllGameSettingService.execute({}, context)
 * // Returns: { gameSettings: [...] }
 */
export default class GetAllGameSettingService extends ServiceBase {
  /**
   * Main execution method that retrieves all game settings
   *
   * Process Flow:
   * 1. Extract GameSetting and Game models from context
   * 2. Query all GameSetting records with eager loading of related Game info
   * 3. Include only game name in the response
   * 4. Convert Sequelize instances to plain JSON objects
   * 5. Return array of game settings or empty array if none found
   *
   * @async
   * @returns {Promise<{gameSettings: Array}>} Array of game settings with game details
   */
  async run () {
    const {
      dbModels: {
        GameSetting: GameSettingModel,
        Game: GameModel
      },
      sequelizeTransaction
    } = this.context

    try {
      // Fetch all game settings with associated game information
      // The 'include' eagerly loads the Game model with only 'name' attribute
      const gameSettings = await GameSettingModel.findAll({
        include: { model: GameModel, as: 'gameDetails', attributes: ['name'] },
        transaction: sequelizeTransaction
      })

      // Convert Sequelize models to plain objects for API response
      return {
        gameSettings: gameSettings.map(gameSetting => gameSetting?.toJSON()) || []
      }
    } catch (error) {
      // Return error if database query fails
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
