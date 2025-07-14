import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    gameImageId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show game image details
 * @export
 * @class GetGameImageDetailsService
 * @extends {ServiceBase}
 */
export default class GetGameImageDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        GameImage: GameImageModel
      },
      sequelizeTransaction
    } = this.context

    const { gameImageId } = this.args

    const gameImage = await GameImageModel.findOne({
      where: { id: gameImageId },
      transaction: sequelizeTransaction
    })
    return { gameImage: gameImage?.toJSON() }
  }
}
