import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

/**
 * Input validation schema for game list query parameters
 * @type {Object}
 * @property {string} limit - Number of records to fetch per page
 * @property {string} offset - Starting position for pagination
 * @property {string} name - Optional game name filter (case-insensitive search)
 */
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
 * Service to fetch paginated list of games with optional name filtering
 * Supports pagination and case-insensitive game name search
 *
 * @export
 * @class GetAllGamesService
 * @extends {ServiceBase}
 *
 * @example
 * const result = await GetAllGamesService.execute(
 *   { limit: '10', offset: '0', name: 'roulette' },
 *   context
 * )
 * // Returns: { count: 5, rows: [...] }
 */
export default class GetAllGamesService extends ServiceBase {
  /**
   * Returns the AJV compiled validator for input constraints
   * @returns {Function} Compiled AJV validator
   */
  get constraints () {
    return constraints
  }

  /**
   * Main execution method that retrieves paginated game list
   *
   * Process Flow:
   * 1. Extract pagination parameters (limit, offset) and optional name filter
   * 2. Build WHERE condition with case-insensitive name matching if provided
   * 3. Remove undefined/null conditions using lodash omitBy
   * 4. Query games with pagination and sort by ID ascending
   * 5. Return total count and paginated results
   *
   * @async
   * @returns {Promise<{count: number, rows: Array}>} Total count and paginated games
   */
  async run () {
    const {
      dbModels: { Game: GameModel },
      sequelizeTransaction
    } = this.context

    // Extract pagination and filter parameters from request
    const { limit, offset, name } = this.args

    // Build WHERE condition: if name is provided, add case-insensitive like filter
    // Op.iLike performs PostgreSQL case-insensitive LIKE search
    const whereCondition = {
      ...((name)
        ? { name: { [Op.iLike]: `%${name}%` } }
        : {})
    }

    // Remove any null or undefined conditions to keep WHERE clause clean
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
