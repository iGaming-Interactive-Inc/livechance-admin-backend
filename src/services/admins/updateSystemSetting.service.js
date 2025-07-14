import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    isShutdown: { type: 'boolean' },
    reason: { type: 'string' }
  },
  required: ['isShutdown', 'reason']
}

const constraints = ajv.compile(schema)

export default class UpdateSystemSettingService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { SystemSettings: SystemSettingsModel },
      sequelizeTransaction
    } = this.context
    const { isShutdown, reason } = this.args
    try {
      // Check if system settings already exist
      const systemSettings = await SystemSettingsModel.findOne({
        transaction: sequelizeTransaction
      })
      if (!systemSettings) {
        return this.addError('NotFoundError', 'System settings not found')
      }

      // isShutDown toggle
      if (systemSettings.isShutdown !== isShutdown) {
        await systemSettings.update(
          { isShutdown, reason },
          { transaction: sequelizeTransaction }
        )
      }

      return {
        message: 'System settings updated successfully'
      }
    } catch (err) {
      return this.addError('InvalidTokenError', 'Invalid or expired token')
    }
  }
}
