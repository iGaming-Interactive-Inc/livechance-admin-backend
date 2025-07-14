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
export default class GetAllSponsorService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdSponsor: AdSponsorModel },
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

    const filterSponsors = _.omitBy(whereCondition, _.isNil)

    const allAdSponsors = await AdSponsorModel.findAndCountAll({
      where: filterSponsors,
      limit,
      offset,
      order: [['id', 'ASC']],
      raw: true,
      transaction: sequelizeTransaction
    })
    return allAdSponsors
  }
}
