import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    role: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to get all roles
 * @export
 * @class  GetAdminRoleService
 * @extends {ServiceBase}
 */

export default class GetAdminRoleService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        AdminRole: AdminRoleModel
      },
      sequelizeTransaction
    } = this.context

    const { offset, limit, role } = this.args

    const whereCondition = {
      ...((role)
        ? { name: { [Op.iLike]: `%${role}%` } }
        : {})
    }

    const filterAdminRole = _.omitBy(whereCondition, _.isNil)

    const adminRole = await AdminRoleModel.findAndCountAll({
      where: filterAdminRole,
      limit,
      offset,
      order: [
        ['id', 'ASC']
      ],
      transaction: sequelizeTransaction
    })

    return adminRole
  }
}
