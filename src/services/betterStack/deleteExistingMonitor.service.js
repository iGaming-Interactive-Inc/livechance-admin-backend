import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import config from '../../configs/app.config'

/**
 * Provides service to delete a specific monitor from Better Stack
 * @export
 * @class DeleteMonitorService
 * @extends {ServiceBase}
 */
export default class DeleteMonitorService extends ServiceBase {
  async run () {
    const { monitorId } = this.args // Extract monitor ID from request arguments

    // Validate that monitor_id is provided
    if (!monitorId) {
      this.addError('InvalidRequest', 'Monitor ID is required')
      return
    }

    // Better Stack API URL
    const betterStackApiUrl = config.get('betterstack.betterstack_api_url')
    const betterStackApiKey = config.get('betterstack.betterstack_api_key')

    try {
      await axios.delete(betterStackApiUrl, {
        headers: {
          Authorization: `Bearer ${betterStackApiKey}`,
          'Content-Type': 'application/json'
        }
      })

      // Return success message
      return { message: `Monitor ${monitorId} deleted successfully` }
    } catch (error) {
      // Handle API errors
      if (error.response) {
        // Better Stack API error response
        const errorMessage = error.response.data?.message || 'Failed to delete monitor'
        this.addError('BetterStackApiError', errorMessage)
      } else {
        // Generic error
        this.addError('InternalServerError', error.message)
      }
    }
  }
}
