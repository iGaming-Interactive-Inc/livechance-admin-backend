import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import ajv from '../../libs/ajv'
import config from '../../configs/app.config'

const schema = {
  type: 'object',
  properties: {
    monitor_type: { type: 'string' },
    url: { type: 'string', format: 'uri' },
    pronounceable_name: { type: 'string' }
  },
  required: ['monitor_type', 'url', 'pronounceable_name']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create monitors in Better Stack
 * @export
 * @class CreateMonitorService
 * @extends {ServiceBase}
 */

export default class CreateMonitorService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { name, url, period, timeout, locations } = this.args

    // Better Stack API URL
    const betterStackApiUrl = config.get('betterstack.betterstack_api_url')
    const betterStackApiKey = config.get('betterstack.betterstack_api_key')
    try {
      const response = await axios.post(
        betterStackApiUrl,
        {
          name,
          url,
          period,
          timeout,
          locations // Optional: Specify monitoring locations
        },
        {
          headers: {
            Authorization: `Bearer ${betterStackApiKey}`,
            'Content-Type': 'application/json'
          }
        }
      )

      // Return the new monitor's data and a success message
      return { monitor: response.data, message: 'Monitor Created Successfully' }
    } catch (error) {
      // Handle API errors
      if (error.response) {
        // Better Stack API error response
        const errorMessage = error.response.data?.message || 'Failed to create monitor'
        this.addError('BetterStackApiError', errorMessage)
      } else {
        // Generic error
        this.addError('InternalServerError', error.message)
      }
    }
  }
}
