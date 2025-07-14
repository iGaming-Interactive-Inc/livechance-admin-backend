import bcrypt from 'bcrypt'
import config from '../../configs/app.config'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    oldPassword: { type: 'string' },
    newPassword: {
      type: 'string',
      minLength: 5,
      pattern: '(?=.*[A-Z])'
    }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the changePassword functionality
 * @export
 * @class ChangePasswordService
 * @extends {ServiceBase}
 */

export default class ChangePasswordService extends ServiceBase {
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
      where: { id: adminId },
      raw: true,
      transaction: sequelizeTransaction
    })
    const passwordMatch = await bcrypt.compare(
      this.args.oldPassword,
      adminUser.encryptedPassword
    )
    if (!passwordMatch) {
      return this.addError(
        'InvalidCredentialsErrorType',
        `oldPassword: ${this.args.oldPassword}`
      )
    }
    const newEncryptedPassword = await bcrypt.hash(
      this.args.newPassword,
      config.get('bcrypt.hashing_rounds')
    )
    await AdminUserModel.update(
      {
        encryptedPassword: newEncryptedPassword
      },
      {
        where: { id: adminUser.id },
        transaction: sequelizeTransaction
      }
    )
    return {
      message: 'Password Changed successfully'
    }
  }
}
