import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'

const schema = {
  type: 'object',
  properties: {
    gameIds: { type: 'array', items: { type: 'string' } }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to update casino games sort order
 * @export
 * @class UpdateCasinoGamesSortOrderService
 * @extends {ServiceBase}
 */
export default class UpdateCasinoGamesSortOrderService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        CasinoGame: CasinoGameModel
      },
      sequelizeTransaction
    } = this.context

    const { gameIds } = this.args

    try {
      const games = await CasinoGameModel.findAll({
        attributes: ['id'],
        where: {
          id: {
            [Op.in]: gameIds
          }
        },
        transaction: sequelizeTransaction,
        order: [['id', 'ASC']]
      })

      const availableGameIds = games.map(game => game.id)

      const missingIds = gameIds.filter(id => !availableGameIds.includes(id))
      if (missingIds.length > 0) {
        return this.addError('InvalidGameIdsErrorType', 'Some Game IDs are invalid')
      }

      await Promise.all(
        gameIds.map((gameId, index) => {
          return CasinoGameModel.update(
            { sortOrder: index + 1 },
            {
              where: {
                id: gameId
              },
              transaction: sequelizeTransaction
            }
          )
        })
      )

      return {
        message: 'Games Order Updated Successfully'
      }
    } catch (e) {
      console.log(e)
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
