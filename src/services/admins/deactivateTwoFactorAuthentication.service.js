import ServiceBase from '../../libs/serviceBase'

/**
 * Service to disable 2 factor authentication for admin user
 * @export
 * @class DeactivateTwoFactorAuthenticationService
 * @extends {ServiceBase}
 */
export default class DeactivateTwoFactorAuthenticationService extends ServiceBase {
  async run () {
    const {
      dbModels: { AdminUser: AdminUserModel },
      sequelizeTransaction
    } = this.context

    const { adminId } = this.args

    const adminUser = await AdminUserModel.findOne({
      where: { id: adminId }
    })

    if (!adminUser) return this.addError('UserNotExistsErrorType', 'Admin User Not Found')

    adminUser.twoFactorEnabled = false
    adminUser.twoFactorSecretKey = null
    await adminUser.save({ transaction: sequelizeTransaction })
    return { message: '2FA deactivated Successfully', user: adminUser.toJSON() }
  }
}
