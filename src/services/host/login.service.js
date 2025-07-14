import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { setData } from '../../helpers/redis.helpers'
import { getUserTokenCacheKey } from '../../utils/user.utils'

export default class HostLoginService extends ServiceBase {
  async run () {
    const hostObj = {
      userNameOrEmail: this.args.userNameOrEmail,
      password: this.args.password,
      userToken: this.args.userToken
    }
    const {
      dbModels: { Host: HostModel }
    } = this.context

    const whereCondition = {
      [Op.or]: [
        { userName: hostObj.userNameOrEmail },
        { email: hostObj.userNameOrEmail }
      ]
    }
    const host = await HostModel.findOne({ where: whereCondition })
    if (!host) return this.addError('InvalidCredentials')

    // TODO: Remove this validation
    // if (!host.emailVerified) return this.addError('EmailNotVerifiedErrorType', `email: ${hostObj.userNameOrEmail} is not verified`)

    if (!(await bcrypt.compare(hostObj.password, host.encryptedPassword))) return this.addError('InvalidCredentialsErrorType', 'Wrong Password')

    // generate the access token
    const accessToken = await jwt.sign(
      { id: host.id, email: host.email },
      config.get('jwt.login_token_secret'),
      { expiresIn: config.get('jwt.login_token_expiry') }
    )
    // set token in redis
    const cacheTokenKey = getUserTokenCacheKey(host.id)
    setData(cacheTokenKey, accessToken, config.get('jwt.login_token_expiry'))

    return { accessToken, host, successful: true, errors: [] }
  }
}
