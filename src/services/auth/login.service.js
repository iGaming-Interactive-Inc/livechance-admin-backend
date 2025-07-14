import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import speakeasy from 'speakeasy'
import ajv from '../../libs/ajv'
import config from '../../configs/app.config'
import ServiceBase from '../../libs/serviceBase'
import { setData } from '../../helpers/redis.helpers'
import { getAdminTokenCacheKey } from '../../utils/admin.utils'

const schema = {
  type: 'object',
  properties: {
    email: { type: 'string' },
    password: { type: 'string' },
    token: { type: 'number' }
  },
  required: ['email', 'password']
}

const constraints = ajv.compile(schema)

export default class LoginService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    let { email, password, token } = this.args
    email = email.toLowerCase()
    const {
      dbModels: {
        AdminUser: AdminUserModel,
        AdminRole: AdminRoleModel,
        AdminLoginLog: AdminLoginLogModel
      },
      sequelizeTransaction
    } = this.context

    const user = await AdminUserModel.findOne({
      where: { email },
      raw: true,
      transaction: sequelizeTransaction
    })

    if (!user) return this.addError('UserNotExistsErrorType', `email: ${email}`)

    if (!user.active) return this.addError('UserNotActiveErrorType', 'User is not active')

    const { id, encryptedPassword, firstName, lastName } = user

    const valid = await bcrypt.compare(password, encryptedPassword)
    if (!valid) return this.addError('LoginFailureErrorType', 'Invalid password')

    if (user.twoFactorEnabled === true) {
      if (!token) return this.addError('LoginTokenRequireErrorType', 'Required 2FA Token')
      const validated = speakeasy.totp.verify({
        secret: user.twoFactorSecretKey,
        encoding: 'base32',
        token
      })
      if (!validated) {
        return this.addError('SomethingWentWrongErrorType', 'Invalid token')
      }
    }

    const accessToken = await jwt.sign(
      { email, adminId: id },
      config.get('jwt.login_token_secret'), { expiresIn: config.get('jwt.login_token_expiry') }
    )

    const role = await AdminUserModel.findByPk(id, {
      attributes: ['permission', 'id'],
      include: { model: AdminRoleModel, as: 'role', attributes: ['permission', 'name', 'roleType'] },
      transaction: sequelizeTransaction
    })

    // To update lastLoginTime for admin user
    await role.set({ loginTime: Date.now() }).save({
      transaction: sequelizeTransaction
    })

    const signInIp =
      (this.context.req.headers['x-forwarded-for'] || '').split(',')[0] ||
      this.context.req.connection.remoteAddress

    await AdminLoginLogModel.create(
      {
        adminUserId: user.id,
        name: user.userName,
        loginTime: Date.now(),
        loginIp: signInIp,
        deviceType: this.context.req.headers['sec-ch-ua-platform']?.replaceAll('"', '')?.replaceAll("'", ''),
        device: this.context.req.headers['sec-ch-ua']?.split(';')?.[0]?.replaceAll('"', '')?.replaceAll("'", '')
      },
      {
        transaction: sequelizeTransaction
      }
    )

    // To merge Role permission and extra permission given to user
    const updatedRole = role.role
    updatedRole.permission = { ...role.role.permission, ...role.permission }

    // set token in redis
    const cacheTokenKey = getAdminTokenCacheKey(user.id)
    setData(cacheTokenKey, accessToken, config.get('jwt.login_token_expiry'))

    return { adminId: id, firstName, lastName, accessToken, role: updatedRole, message: 'Access Token created successfully' }
  }
}
