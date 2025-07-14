import ServiceBase from '../../libs/serviceBase'
import { removeData } from '../../helpers/redis.helpers'
import { getAdminTokenCacheKey } from '../../utils/admin.utils'

export default class LogoutService extends ServiceBase {
  async run () {
    const { auth: { adminId } } = this.context
    const { dbModels: { AdminUser } } = this.context
    const user = await AdminUser.findOne(
      { where: { id: adminId } }
    )

    // delete token from redis
    const cacheTokenKey = getAdminTokenCacheKey(user.id)
    removeData(cacheTokenKey)

    return { adminId: user.id, message: 'Logout successfully' }
  }
}
