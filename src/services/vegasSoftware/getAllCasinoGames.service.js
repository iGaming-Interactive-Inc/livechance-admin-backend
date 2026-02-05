/**
 * List Casino Games Service
 *
 * Purpose:
 * - Retrieve paginated casino games with optional filters on name/code/status
 *   and mandatory category match.
 * - Include aggregator, provider, and category associations.
 *
 * Inputs:
 * - `gameCategory` (string), `limit` (string/number), `offset` (string/number),
 *   `gameName` (string, partial), `gameCode` (string, partial), `status` (string/boolean).
 *
 * Outputs:
 * - `{ count, rows }` with rows serialized to JSON.
 * - `addError('RecordNotFoundErrorType', ...)` when no records match.
 */
import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import _ from 'lodash'
import { Op } from 'sequelize'

const schema = {
  type: 'object',
  properties: {
    gameCategory: { type: 'string' },
    limit: { type: 'string' },
    offset: { type: 'string' },
    gameName: { type: 'string' },
    gameCode: { type: 'string' },
    status: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class ListCasinoGamesService extends ServiceBase {
  /**
   * AJV constraints for validating incoming arguments.
   */
  get constraints () {
    return constraints
  }

  /**
   * Execute filtered, paginated query for casino games with joined associations.
   * Builds case-insensitive partial matches for `gameName` and `gameCode`.
   * @returns {object} `{ count, rows }` or a standardized error via `addError`.
   */
  async run () {
    const {
      dbModels: { CasinoGame: CasinoGameModel, GameProvider: GameProviderModel, GameCategory: GameCategoryModel, GameAggregator: GameAggregatorModel }
    } = this.context

    const { limit, offset, gameName, gameCode, status } = this.args

    // Category filter applied on the joined category association
    const whereCondition = {
      gameCategory: this.args.gameCategory
    }
    // Main query filters: status and optional partial name/code
    const whereCondition1 = {
      status,
      ...((gameName)
        ? { gameName: { [Op.iLike]: `%${gameName}%` } }
        : {}),
      ...((gameCode)
        ? { gameCode: { [Op.iLike]: `%${gameCode}%` } }
        : {})
    }
    const filterCategory = _.omitBy(whereCondition, _.isNil)
    const filterCategory1 = _.omitBy(whereCondition1, _.isNil)

    try {
      const casinoGameDetails = await CasinoGameModel.findAndCountAll({
        where: filterCategory1,
        include: [
          // Join aggregator/provider/category for display context
          { model: GameAggregatorModel, attributes: ['name', 'id', 'status'], as: 'aggregator' },
          { model: GameProviderModel, attributes: ['name', 'gameAggregatorId', 'logo', 'status', 'id'], as: 'provider' },
          { model: GameCategoryModel, where: filterCategory, attributes: ['gameCategory', 'image', 'status', 'id'], as: 'gameCategory' }
        ],
        offset,
        limit,
        order: [['id', 'ASC']]
      })

      if (!casinoGameDetails.rows.length) {
        return this.addError('RecordNotFoundErrorType', 'Record Not Found')
      }

      return {
        count: casinoGameDetails.count,
        rows: casinoGameDetails.rows.map(casinoGameDetail => casinoGameDetail?.toJSON()) || []
      }
    } catch (error) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
