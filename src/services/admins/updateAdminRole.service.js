import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import _ from 'lodash'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    roleType: { type: 'string' },
    permission: { type: 'object' }
  },
  required: ['id']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to update roles
 * @export
 * @class  UpdateAdminRoleService
 * @extends {ServiceBase}
 */

export default class UpdateAdminRoleService extends ServiceBase {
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

    const { id, name, roleType, permission } = this.args

    const roleExist = await AdminRoleModel.findByPk(id)

    if (!roleExist) return this.addError('AdminRoleNotExistsErrorType')

    if (name) {
      const role = await AdminRoleModel.findOne({
        where: { name, id: { [Op.not]: id } },
        transaction: sequelizeTransaction
      })

      if (role) return this.addError('AdminRoleAlreadyExistsErrorType')
    }
    const updateData = {
      name,
      roleType,
      permission
    }

    const filterUpdateData = _.omitBy(updateData, _.isNil)

    const updateAdminRole = await AdminRoleModel.update(
      filterUpdateData,
      {
        where: { id },
        transaction: sequelizeTransaction
      }
    )

    if (!updateAdminRole) {
      return this.addError('NotExistsErrorType')
    }

    return {
      message: 'Admin Role updated'
    }
  }
}
