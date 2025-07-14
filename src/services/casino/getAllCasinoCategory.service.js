import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    gameCategory: { type: 'string' },
    status: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all categories
 * @export
 * @class GetAllCasinoCategoryService
 * @extends {ServiceBase}
 */
export default class GetAllCasinoCategoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { GameCategory: GameCategoryModel },
      sequelizeTransaction
    } = this.context
    const { limit, offset, gameCategory, status } = this.args

    const whereCondition = {
      status,
      ...((gameCategory)
        ? { gameCategory: { [Op.iLike]: `%${gameCategory}%` } }
        : {})
    }

    const filterCategory = _.omitBy(whereCondition, _.isNil)

    const categoryDetails = await GameCategoryModel.findAndCountAll({
      where: filterCategory,
      limit,
      offset,
      order: [
        ['sort_order', 'ASC']
      ],
      transaction: sequelizeTransaction
    })

    return categoryDetails
  }
}
