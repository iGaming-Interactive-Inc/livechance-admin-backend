import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    email: { type: 'string' },
    status: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllAdminUserService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        AdminUser: AdminUserModel,
        AdminRole: AdminRoleModel
      },
      sequelizeTransaction
    } = this.context
    const { offset, limit, email, status } = this.args

    const whereCondition = {
      ...((email)
        ? { email: { [Op.iLike]: `%${email}%` } }
        : {}),
      active: status
    }

    const filterAdminUsers = _.omitBy(whereCondition, _.isNil)

    const allAdminUsers = await AdminUserModel.findAndCountAll({
      where: filterAdminUsers,
      include: { model: AdminRoleModel, attributes: ['permission', 'name', 'roleType'], as: 'role' },
      limit,
      offset,
      order: [
        ['id', 'ASC']
      ],
      attributes: { exclude: ['encryptedPassword'] },
      transaction: sequelizeTransaction
    })

    const rows = allAdminUsers.rows.map(allAdmin => {
      const jsonData = allAdmin?.toJSON()
      jsonData.role.permission = { ...jsonData?.role?.permission, ...jsonData.permission }
      return jsonData
    }) || []

    return {
      count: allAdminUsers.count,
      rows
    }
  }
}
