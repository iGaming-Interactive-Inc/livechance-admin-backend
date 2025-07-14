import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    adminId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAdminDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        AdminUser: AdminUserModel,
        AdminRole: AdminRoleModel
      },
      auth: { adminId: id },
      sequelizeTransaction
    } = this.context

    const { adminId = id } = this.args

    const adminDetail = await AdminUserModel.findOne({
      where: { id: adminId },
      include: { model: AdminRoleModel, as: 'role', attributes: ['permission', 'name', 'roleType'] },
      attributes: { exclude: ['encryptedPassword'] },
      transaction: sequelizeTransaction
    })

    if (!adminDetail) {
      this.addError('UserNotExistsErrorType', `adminId ${this.args.adminId}`)
      return
    }

    adminDetail.role.permission = { ...adminDetail?.role?.permission, ...adminDetail.permission }

    return adminDetail
  }
}
