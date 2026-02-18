import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    isShutdown: { type: 'boolean' },
    reason: { type: 'string' },
    payoutReleaseMethod: { type: 'string', enum: ['MANUAL', 'AUTOMATIC'] }
  },
  required: []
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
    const { isShutdown, reason, payoutReleaseMethod } = this.args
    try {
      // Check if system settings already exist
      const systemSettings = await SystemSettingsModel.findOne({
        transaction: sequelizeTransaction
      })
      if (!systemSettings) {
        return this.addError('NotFoundError', 'System settings not found')
      }

      const updates = {}

      // isShutDown toggle
      if (isShutdown !== undefined && systemSettings.isShutdown !== isShutdown) {
        updates.isShutdown = isShutdown
        if (reason !== undefined) updates.reason = reason
      }

      // Payout release method toggle
      if (payoutReleaseMethod !== undefined && systemSettings.payoutReleaseMethod !== payoutReleaseMethod) {
        updates.payoutReleaseMethod = payoutReleaseMethod
      }

      if (Object.keys(updates).length > 0) {
        await systemSettings.update(updates, { transaction: sequelizeTransaction })
      }

      return {
        message: 'System settings updated successfully',
        payoutReleaseMethod: systemSettings.payoutReleaseMethod
      }
    } catch (err) {
      return this.addError('InvalidTokenError', 'Invalid or expired token')
    }
  }
}
