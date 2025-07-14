import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to get a role details
 * @export
 * @class  GetAdminRoleDetailService
 * @extends {ServiceBase}
 */

export default class GetAdminRoleDetailService extends ServiceBase {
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

    const { id } = this.args

    const adminRoleDetail = await AdminRoleModel.findOne({
      where: { id },
      transaction: sequelizeTransaction
    })

    if (!adminRoleDetail) {
      this.addError('AdminRoleNotExistsErrorType')
      return
    }

    return adminRoleDetail
  }
}
