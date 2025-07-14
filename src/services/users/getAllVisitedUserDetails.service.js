import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllVisitedUserDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        VisitedUserDetails: VisitedUserDetailsModel
      },
      sequelizeTransaction
    } = this.context
    const { offset, limit } = this.args

    const allVisitedUsers = await VisitedUserDetailsModel.findAndCountAll({
      limit,
      offset,
      order: [
        ['id', 'DESC']
      ],
      transaction: sequelizeTransaction
    })

    return {
      count: allVisitedUsers.count,
      rows: allVisitedUsers.rows.map(allVisitedUser => allVisitedUser?.toJSON()) || []
    }
  }
}
