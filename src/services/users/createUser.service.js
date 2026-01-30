import axios from 'axios'
import bcrypt from 'bcrypt'
import { Op } from 'sequelize'
import { v4 as uuid } from 'uuid'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { EMAIL_TEMPLATE_CATEGORY, USER_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    email: { type: 'string' },
    firstName: { type: 'string' },
    lastName: { type: 'string' },
    phone: { type: 'string' },
    password: {
      type: 'string',
      pattern: '(?=.*[A-Z])',
      minLength: 5
    },
    userName: { type: 'string' },
    active: { type: 'boolean' },
    emailVerified: { type: 'boolean' },
    userType: { type: 'string' },
    country: { type: 'string' },
    // ✅ Leveling and RakeBack Defaults — FIXED
    level: { type: 'number', default: 1 },
    currentXp: { type: 'number', default: 0 },
    nextLevelXp: { type: 'number', default: 1000 },
    lifetimeXp: { type: 'number', default: 0 },
    rakeBackPercentage: { type: 'number', default: 0 },
    totalRakeBackEarned: { type: 'number', default: 0 }
  },
  required: ['email', 'password', 'userName'],
  additionalProperties: false
}

const constraints = ajv.compile(schema)

export default class CreateUserService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        User: UserModel,
        Currency: CurrencyModel,
        Wallet: WalletModel,
        UserToken: UserTokenModel,
        CrmTemplate: CrmTemplateModel
      },
      sequelizeTransaction
    } = this.context

    const userObj = {
      email: this.args?.email?.toLowerCase?.(),
      userName: this.args?.userName?.toLowerCase?.(),
      firstName: this.args.firstName,
      lastName: this.args.lastName,
      phone: this.args.phone,
      password: this.args.password,
      active: this.args.active,
      emailVerified: this.args.emailVerified,
      userType: this.args.userType || USER_TYPES.USER,
      country: this.args.country
    }

    const emailExist = userObj.email

    if (!emailExist) return this.addError('EmailNotFoundErrorType', `email: ${emailExist}`)

    const whereCondition = {
      [Op.or]: [
        {
          userName: userObj.userName
        },
        {
          email: userObj.email
        }
      ]
    }

    const user = await UserModel.findOne({
      where: whereCondition,
      paranoid: false,
      transaction: sequelizeTransaction
    })

    if (user) return this.addError('PlayerAlreadyExistsErrorType', `User already exist with email: ${userObj.email} or username: ${userObj.userName}`)

    userObj.encryptedPassword = await bcrypt.hash(userObj.password, config.get('bcrypt.hashing_rounds'))

    const newUser = await UserModel.create(userObj,
      { transaction: sequelizeTransaction }
    )

    const currencies = await CurrencyModel.findAll({ transaction: sequelizeTransaction })

    const promises = currencies.map((currency) => {
      return WalletModel.create({
        ownerId: newUser.dataValues.id,
        ownerType: USER_TYPES.USER,
        amount: '0',
        currencyId: currency.id,
        primary: currency.primary
      }, { transaction: sequelizeTransaction })
    })

    await Promise.all(promises)

    const crmTemplate = await CrmTemplateModel.findOne({
      where: {
        category: userObj.emailVerified
          ? EMAIL_TEMPLATE_CATEGORY.WELCOME_ONBOARD
          : EMAIL_TEMPLATE_CATEGORY.WELCOME_AND_VERIFY_EMAIL
      },
      transaction: sequelizeTransaction
    })

    if (!crmTemplate) {
      this.addError('SomethingWentWrongErrorType', 'Email template not found.')
      return
    }

    let emailData

    if (userObj.emailVerified) {
      // Welcome aboard email
      emailData = {
        name: userObj.userName || 'user',
        appName: config.get('app.app_name'),
        loginPageUrl: config.get('user_frontend_app_url')
      }
    } else {
      // Welcome and verify user email
      const userId = newUser.dataValues.id
      const token = uuid()

      await UserTokenModel.create(
        {
          userId,
          token: token,
          tokenType: 'email',
          actioneeType: USER_TYPES.USER
        },
        { transaction: sequelizeTransaction }
      )

      const verifyEmailUrl = `${config.get('user_frontend_app_url')}/verify/${userId}/${token}`
      emailData = {
        email: userObj.email,
        verifyEmailUrl,
        appName: config.get('app.app_name'),
        name: userObj.userName || 'user'
      }
      console.log('✌️verifyEmailUrl --->', verifyEmailUrl)
      console.log('✌️emailData --->', emailData)
    }

    await axios.post(`${config.get('game_engine_url')}/api/v1/mail/send-mail`, {
      email: userObj.email,
      crmId: crmTemplate.id,
      emailDynamicData: emailData
    })

    return { newUser: newUser.toJSON(), message: 'User Created Successfully' }
  }
}
