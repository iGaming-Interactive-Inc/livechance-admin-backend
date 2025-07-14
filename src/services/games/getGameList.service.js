import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    name: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all custom games
 * @export
 * @class GetAllGamesService
 * @extends {ServiceBase}
 */
export default class GetAllGamesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Game: GameModel },
      sequelizeTransaction
    } = this.context

    const { limit, offset, name } = this.args

    const whereCondition = {
      ...((name)
        ? { name: { [Op.iLike]: `%${name}%` } }
        : {})
    }

    const filterCustomGames = _.omitBy(whereCondition, _.isNil)

    const gameDetails = await GameModel.findAndCountAll({
      where: filterCustomGames,
      limit,
      offset,
      order: [
        ['id', 'ASC']
      ],
      transaction: sequelizeTransaction
    })

    return gameDetails
  }
}
