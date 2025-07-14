import ServiceBase from '../../libs/serviceBase'

/**
 * Provides service to show all game settings details
 * @export
 * @class GetAllGameSettingService
 * @extends {ServiceBase}
 */
export default class GetAllGameSettingService extends ServiceBase {
  async run () {
    const {
      dbModels: {
        GameSetting: GameSettingModel,
        Game: GameModel
      },
      sequelizeTransaction
    } = this.context

    try {
      const gameSettings = await GameSettingModel.findAll({
        include: { model: GameModel, as: 'gameDetails', attributes: ['name'] },
        transaction: sequelizeTransaction
      })

      return {
        gameSettings: gameSettings.map(gameSetting => gameSetting?.toJSON()) || []
      }
    } catch (error) {
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
