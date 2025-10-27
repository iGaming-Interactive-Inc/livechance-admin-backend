import ServiceBase from '../../libs/serviceBase'
import { removeData } from '../../helpers/redis.helpers'
import { getAdminTokenCacheKey } from '../../utils/admin.utils'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    adminStatus: { type: 'boolean' },
    adminId: { type: 'string' }
  },
  required: ['adminId', 'adminStatus']
}

const constraints = ajv.compile(schema)

export default class ChangeAdminStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdminUser: AdminUserModel },
      sequelizeTransaction
    } = this.context
    const { adminStatus, adminId } = this.args

    const admin = await AdminUserModel.update(
      { active: adminStatus },
      {
        where: { id: adminId },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )

    if (!admin) {
      return this.addError('UserNotExistsErrorType', `adminId: ${adminId}`)
    }
    // delete token from redis if admin is set to inactive
    if (!adminStatus) {
      const cacheTokenKey = getAdminTokenCacheKey(adminId)
      removeData(cacheTokenKey)
    }
    return { adminStatus: admin.active, message: 'Admin Status Changed Successfully' }
  }
}
