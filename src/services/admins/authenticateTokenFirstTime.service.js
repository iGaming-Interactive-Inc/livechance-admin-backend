import ServiceBase from '../../libs/serviceBase'
import speakeasy from 'speakeasy'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    token: { type: 'number' }
  },
  required: ['token']
}
const constraints = ajv.compile(schema)

/**
 * Service of Authenticate the token for the first time when user enable 2 factor authentication
 * @export
 * @class AuthenticateTokenFirstTimeService
 * @extends {ServiceBase}
 */
export default class AuthenticateTokenFirstTimeService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdminUser: AdminUserModel },
      auth: { adminId },
      sequelizeTransaction
    } = this.context

    const adminUser = await AdminUserModel.findOne({
      where: { id: adminId }
    })

    if (adminUser) {
      const base32secret = adminUser.twoFactorSecretKey
      const verified = speakeasy.totp.verify({
        secret: base32secret,
        encoding: 'base32',
        token: this.args.token
      })

      if (verified) {
        adminUser.twoFactorEnabled = true
        await adminUser.save({ transaction: sequelizeTransaction })
        return { message: 'Admin user verified', adminUser: adminUser.toJSON() }
      } else {
        return this.addError('InvalidVerificationTokenErrorType', 'Wrong Input')
      }
    } else {
      return this.addError('UserNotExistsErrorType', 'Admin User Not Found')
    }
  }
}
