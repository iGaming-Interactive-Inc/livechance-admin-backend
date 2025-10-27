import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import { PERMISSIONS } from '../../libs/permissions'

const schema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    roleType: { type: 'string' }
  },
  required: ['name', 'roleType']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create roles
 * @export
 * @class  CreateAdminRoleService
 * @extends {ServiceBase}
 */

export default class CreateAdminRoleService extends ServiceBase {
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

    const { name, roleType } = this.args

    const role = await AdminRoleModel.findOne({
      where: { name },
      transaction: sequelizeTransaction
    })

    if (role) return this.addError('AdminRoleAlreadyExistsErrorType')

    const newAdminRole = await AdminRoleModel.create({
      name,
      roleType,
      permission: PERMISSIONS
    },
    { transaction: sequelizeTransaction }
    )

    return { newRole: newAdminRole.toJSON(), message: 'Role Created Successfully' }
  }
}
