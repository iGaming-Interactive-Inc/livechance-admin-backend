import ServiceBase from '../../libs/serviceBase'

/**
 * Service to check whether the website is up or down.
 * @export
 * @class IsWebsiteUpOrNotService
 * @extends {ServiceBase}
 */
export default class isServerUp extends ServiceBase {
  async run () {
    const {
      dbModels: { SystemSettings: SystemSettingsModel },
      sequelizeTransaction
    } = this.context
    try {
      // Fetch system settings
      const systemSettingsValues = await SystemSettingsModel.findOne({
        transaction: sequelizeTransaction
      })

      // Handle the case where no settings are found
      if (!systemSettingsValues) {
        return this.addError('NotFoundError', 'System settings not found.')
      }

      return {
        isServerUp: !systemSettingsValues.isShutdown,
        payoutReleaseMethod: systemSettingsValues.payoutReleaseMethod || 'MANUAL'
      }
    } catch (error) {
      // Log and handle unexpected errors
      this.context.logger.error('Error in IsWebsiteUpOrNotService', {
        error: error.message,
        stack: error.stack
      })

      return this.addError('InternalServerError', 'An unexpected error occurred.')
    }
  }
}
