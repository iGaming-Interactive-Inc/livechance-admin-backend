import qrcode from 'qrcode'
import speakeasy from 'speakeasy'
import ServiceBase from '../../libs/serviceBase'

/**
 * Service to generate the secret and QR code for 2 factor authorization
 * @export
 * @class GenerateSecretCodeService
 * @extends {ServiceBase}
 */
export default class GenerateSecretCodeService extends ServiceBase {
  async run () {
    const {
      dbModels: { AdminUser: AdminUserModel },
      sequelizeTransaction,
      auth: { adminId }
    } = this.context

    const adminUser = await AdminUserModel.findOne({
      where: { id: adminId },
      transaction: sequelizeTransaction
    })
    let dataURL
    if (adminUser) {
      const secret = speakeasy.generateSecret()
      // saving secret_key in AdminUser model
      adminUser.twoFactorSecretKey = secret.base32
      await adminUser.save({ transaction: sequelizeTransaction })
      try {
        dataURL = await qrcode.toDataURL(secret.otpauth_url)
      } catch (err) {
        return this.addError('SomethingWentWrongErrorType', 'Something went wrong')
      }
    } else {
      return this.addError('UserNotExistsErrorType', 'User Not Found')
    }
    return { dataURL }
  }
}
