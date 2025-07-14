import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    search: { type: 'string' },
    status: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all banner details
 * @export
 * @class GetAllBannersService
 * @extends {ServiceBase}
 */
export default class GetAllBannersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Banner: BannerModel
      },
      sequelizeTransaction
    } = this.context

    const { offset, limit, search, status } = this.args

    const whereCondition = {
      [Op.or]: [
        {
          name: { [Op.startsWith]: [search] }
        }
      ],
      enabled: status
    }

    const filterBanners = _.omitBy(whereCondition, _.isNil)

    try {
      const banners = await BannerModel.findAndCountAll({
        where: filterBanners,
        limit,
        offset,
        order: [['id', 'ASC']],
        transaction: sequelizeTransaction
      })

      return {
        count: banners.count,
        rows: banners.rows.map(banner => banner?.toJSON()) || []
      }
    } catch (error) {
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
