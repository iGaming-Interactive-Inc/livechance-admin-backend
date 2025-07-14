import axios from 'axios'
import { v4 as uuid } from 'uuid'
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import { EMAIL_TEMPLATE_CATEGORY } from '../../libs/constants'

/**
 * it provides service of forgot password for a admin user
 * @export
 * @class ForgotPasswordService
 * @extends {ServiceBase}
 */
export default class ForgotPasswordService extends ServiceBase {
  async run () {
    const {
      dbModels: { AdminUser: AdminUserModel, CrmTemplate: CrmTemplateModel },
      sequelizeTransaction
    } = this.context

    const adminUser = await AdminUserModel.findOne({
      where: { email: this.args.email?.toLowerCase?.() },
      transaction: sequelizeTransaction
    })

    if (!adminUser) {
      this.addError('UserNotExistsErrorType', 'Admin user not exists.')
      return
    }

    try {
      adminUser.token = uuid()
      adminUser.save({ transaction: sequelizeTransaction })

      const crmTemplate = await CrmTemplateModel.findOne({
        where: { category: EMAIL_TEMPLATE_CATEGORY.RESET_PASSWORD },
        transaction: sequelizeTransaction
      })

      if (!crmTemplate) {
        this.addError('SomethingWentWrongErrorType', 'Email template not found.')
        return
      }

      const resetPasswordLink = `${config.get('admin_frontend_app_url')}/reset-password/${adminUser.id}/${adminUser.token}`
      const emailData = {
        resetPasswordLink,
        appName: config.get('app.app_name'),
        name: adminUser.firstName || 'Admin'
      }

      await axios.post(`${config.get('game_engine_url')}/api/v1/mail/send-mail`, {
        email: adminUser.email,
        crmId: crmTemplate.id,
        emailDynamicData: emailData
      })
    } catch (error) {
      return this.addError('SomethingWentWrongErrorType', 'Something went wrong')
    }

    return { message: 'Please check your email' }
  }
}
