import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import config from '../../configs/app.config'

/**
 * Provides service to fetch a specific monitor's details from Better Stack
 * @export
 * @class GetMonitorByIdService
 * @extends {ServiceBase}
 */
export default class GetMonitorByIdService extends ServiceBase {
  async run () {
    const { monitorId } = this.args // Extract monitor ID from request arguments
    // Validate that monitor_id is provided
    if (!monitorId) {
      this.addError('InvalidRequest', 'Monitor ID is required')
      return
    }

    // Better Stack API URL with dynamic monitor_id
    const betterStackApiUrl = config.get('betterstack.betterstack_api_url')
    const betterStackApiKey = config.get('betterstack.betterstack_api_key')

    try {
      const response = await axios.get(betterStackApiUrl, {
        headers: {
          Authorization: `Bearer ${betterStackApiKey}`,
          'Content-Type': 'application/json'
        }
      })
      // Return the fetched monitor's data
      return { monitor: response.data, message: 'Monitor details fetched successfully' }
    } catch (error) {
      // Handle API errors
      if (error.response) {
        // Better Stack API error response
        const errorMessage = error.response.data?.message || 'Failed to fetch monitor details'
        this.addError('BetterStackApiError', errorMessage)
      } else {
        // Generic error
        this.addError('InternalServerError', error.message)
      }
    }
  }
}
