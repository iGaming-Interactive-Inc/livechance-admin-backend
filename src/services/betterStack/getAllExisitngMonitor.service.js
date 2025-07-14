import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import config from '../../configs/app.config'

/**
 * Provides service to fetch all monitors from Better Stack
 * @export
 * @class GetMonitorsService
 * @extends {ServiceBase}
 */

export default class GetMonitorsService extends ServiceBase {
  async run () {
    // Better Stack API URL
    // Better Stack API URL
    const betterStackApiUrl = config.get('betterstack.betterstack_api_url')
    const betterStackApiKey = config.get('betterstack.betterstack_api_key')

    try {
      const response = await axios.get(betterStackApiUrl, {
        headers: {
          Authorization: `Bearer ${betterStackApiKey}`,
          'Content-Type': 'application/json'
        }
      })

      // Return the fetched monitors' data
      return { monitors: response.data, message: 'Monitors fetched successfully' }
    } catch (error) {
      // Handle API errors
      if (error.response) {
        // Better Stack API error response
        const errorMessage = error.response.data?.message || 'Failed to fetch monitors'
        this.addError('BetterStackApiError', errorMessage)
      } else {
        // Generic error
        this.addError('InternalServerError', error.message)
      }
    }
  }
}
