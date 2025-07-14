import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    firstName: { type: 'string' },
    lastName: { type: 'string' },
    userName: { type: 'string' },
    phone: { type: 'string' },
    active: { type: 'boolean' },
    permission: { type: 'object' }
  }
}

const constraints = ajv.compile(schema)

export default class UpdateAdminUserService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdminUser: AdminUserModel },
      sequelizeTransaction
    } = this.context

    const { id, userName } = this.args

    const adminExist = await AdminUserModel.findByPk(id)

    if (!adminExist) return this.addError('AdminNotExistsErrorType')

    const whereCondition = {
      userName: userName?.toLowerCase(),
      id: { [Op.not]: id }
    }

    const user = await AdminUserModel.findOne({
      where: whereCondition,
      paranoid: false,
      transaction: sequelizeTransaction
    })

    if (user) return this.addError('UserNameAlreadyExistsErrorType')

    const admin = await AdminUserModel.update(
      this.args,
      {
        where: { id },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )

    if (!admin) {
      return this.addError('UserNotExistsErrorType', `adminId: ${id}`)
    }

    return {
      message: 'Admin Profile updated'
    }
  }
}
