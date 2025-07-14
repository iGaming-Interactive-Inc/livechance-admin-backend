import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    name: { type: 'string' },
    status: { type: 'string' },
    providerId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all providers
 * @export
 * @class GetAllProviderService
 * @extends {ServiceBase}
 */
export default class GetAllProvidersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { GameProvider: GameProviderModel },
      sequelizeTransaction
    } = this.context
    const { limit, offset, name, providerId, status } = this.args

    const whereCondition = {
      providerId,
      status,
      ...((name)
        ? { name: { [Op.iLike]: `%${name}%` } }
        : {})
    }

    const filterProvider = _.omitBy(whereCondition, _.isNil)

    const providerDetails = await GameProviderModel.findAndCountAll({
      where: filterProvider,
      limit,
      offset,
      order: [
        ['sort_order', 'ASC']
      ],
      transaction: sequelizeTransaction
    })

    return providerDetails
  }
}
