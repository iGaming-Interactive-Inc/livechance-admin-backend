import { Op } from 'sequelize'
import bcrypt from 'bcrypt'
import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import config from '../../configs/app.config'

const schema = {
  type: 'object',
  properties: {
    adminId: {
      type: 'string'
    },
    token: {
      type: 'string'
    },
    password: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to verify password token
 * @export
 * @class ResetPasswordService
 * @extends {ServiceBase}
 */
export default class ResetPasswordService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdminUser: AdminUserModel },
      sequelizeTransaction
    } = this.context
    const { adminId, password: newPassword, token } = this.args

    // const currentDate = new Date()
    // const expirationDate = new Date(
    //   currentDate.setHours(currentDate.getHours() - 3)
    // )
    const adminUser = await AdminUserModel.findOne({
      where: {
        [Op.and]: [
          { id: adminId },
          { token }
          // { updatedAt: { [Op.gt]: expirationDate } }
        ]
      },
      transaction: sequelizeTransaction
    })

    if (!adminUser) {
      return this.addError(
        'InvalidVerificationTokenErrorType',
        'Token is not valid'
      )
    }

    const newHashedPassword = await bcrypt.hash(newPassword, config.get('bcrypt.hashing_rounds'))
    await AdminUserModel.update(
      { encryptedPassword: newHashedPassword, token: null },
      {
        where: {
          id: adminId
        },
        transaction: sequelizeTransaction
      }
    )

    return { message: 'Password reset successfully', email: adminUser.email }
  }
}
