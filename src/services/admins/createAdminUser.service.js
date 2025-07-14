import axios from 'axios'
import bcrypt from 'bcrypt'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { EMAIL_TEMPLATE_CATEGORY } from '../../libs/constants'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    firstName: { type: 'string' },
    lastName: { type: 'string' },
    adminRoleId: { type: 'string' },
    userName: { type: 'string' },
    email: { type: 'string' },
    password: {
      type: 'string',
      pattern: '(?=.*[A-Z])',
      minLength: 5
    },
    phone: { type: 'string' },
    active: { type: 'boolean' }
  },
  required: ['email', 'password', 'userName', 'adminRoleId']
}

const constraints = ajv.compile(schema)

export default class CreateAdminUserService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        AdminUser: AdminUserModel,
        AdminRole: AdminRoleModel,
        CrmTemplate: CrmTemplateModel
      },
      sequelizeTransaction
    } = this.context

    const { email, firstName, lastName, userName, phone, password, active, adminRoleId } = this.args

    const adminRoleIdExist = await AdminRoleModel.findByPk(adminRoleId,
      {
        transaction: sequelizeTransaction
      })

    if (!adminRoleIdExist) return this.addError('AdminRoleNotExistsErrorType')

    const whereCondition = {
      [Op.or]: [{ email: email?.toLowerCase?.() },
        { userName: userName?.toLowerCase() }]
    }

    const user = await AdminUserModel.findOne({
      where: whereCondition,
      paranoid: false,
      transaction: sequelizeTransaction
    })

    if (user) return this.addError('AdminEmailAlreadyExistsErrorType')

    const encryptedPassword = await bcrypt.hash(password, config.get('bcrypt.hashing_rounds'))
    const newAdminUser = await AdminUserModel.create(
      {
        email: email?.toLowerCase?.(),
        encryptedPassword,
        adminRoleId,
        firstName,
        lastName,
        userName,
        phone,
        active
      },
      { transaction: sequelizeTransaction }
    )

    const crmTemplate = await CrmTemplateModel.findOne({
      where: { category: EMAIL_TEMPLATE_CATEGORY.WELCOME_ONBOARD },
      transaction: sequelizeTransaction
    })

    if (!crmTemplate) {
      this.addError('SomethingWentWrongErrorType', 'Email template not found.')
      return
    }

    const emailData = {
      name: firstName || 'Admin',
      appName: config.get('app.app_name'),
      loginPageUrl: `${config.get('admin_frontend_app_url')}/login`
    }

    // Welcome aboard email
    await axios.post(`${config.get('game_engine_url')}/api/v1/mail/send-mail`, {
      email,
      crmId: crmTemplate.id,
      emailDynamicData: emailData
    })

    return { newAdmin: newAdminUser.toJSON() }
  }
}
