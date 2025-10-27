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
 * Provides service for the deleting game image
 * @export
 * @class DeleteGameImageService
 * @extends {ServiceBase}
 */
export default class DeleteGameImageService extends ServiceBase {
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

    if (!gameImage) {
      return this.addError('GameImageNotExistsErrorType', `gameImageId: ${gameImageId}`)
    }

    await GameImageModel.destroy({
      where: { id: gameImageId },
      paranoid: true,
      transaction: sequelizeTransaction
    })

    return {
      message: 'Game Image Deleted Successfully'
    }
  }
}
