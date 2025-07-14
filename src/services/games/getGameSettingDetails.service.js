import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show game setting details
 * @export
 * @class GetGameSettingDetailsService
 * @extends {ServiceBase}
 */
export default class GetGameSettingDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        GameSetting: GameSettingModel,
        Game: GameModel
      },
      sequelizeTransaction
    } = this.context

    const { gameId } = this.args

    const gameSetting = await GameSettingModel.findOne({
      where: { gameId },
      include: { model: GameModel, as: 'gameDetails', attributes: ['name'] },
      transaction: sequelizeTransaction
    })
    return { gameSetting: gameSetting.toJSON() }
  }
}
