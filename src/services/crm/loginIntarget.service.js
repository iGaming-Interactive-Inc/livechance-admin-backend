import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import ajv from '../../libs/ajv'
import config from '../../configs/app.config'
import ServiceBase from '../../libs/serviceBase'
import { setData } from '../../helpers/redis.helpers'
import { getAdminTokenCacheKey } from '../../utils/admin.utils'

const schema = {
  type: 'object',
  properties: {
    email: { type: 'string' },
    password: { type: 'string' }
  },
  required: ['email', 'password']
}

const constraints = ajv.compile(schema)

export default class LoginIntargetService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      let { email, password } = this.args
      email = email.toLowerCase()

      const {
        dbModels: {
          AdminUser: AdminUserModel,
          AdminRole: AdminRoleModel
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

      const { id, encryptedPassword } = user

      const valid = await bcrypt.compare(password, encryptedPassword)

      if (!valid) return this.addError('LoginFailureErrorType', 'Invalid password')

      const accessToken = jwt.sign(
        { email, adminId: id },
        config.get('jwt.login_token_secret'),
        { expiresIn: config.get('jwt.login_token_expiry') }
      )

      await AdminUserModel.findByPk(id, {
        attributes: ['permission', 'id'],
        include: {
          model: AdminRoleModel,
          as: 'role',
          attributes: ['permission', 'name', 'roleType']
        },
        transaction: sequelizeTransaction
      })

      // if (!role || !role.role) {
      //   return this.addError('RoleNotAssignedError', 'Admin has no role assigned')
      // }

      // const updatedRole = {
      //   ...role.role,
      //   permission: { ...role.role.permission, ...role.permission }
      // }

      const cacheTokenKey = getAdminTokenCacheKey(user.id)

      setData(cacheTokenKey, accessToken, config.get('jwt.login_token_expiry'))

      return {
        accessToken,
        message: 'Access Token created successfully'
      }
    } catch (error) {
      console.error('LoginIntargetService Error:', error)

      return this.addError(
        'InternalServerError',
        error.message || 'Something went wrong while logging in'
      )
    }
  }
}
