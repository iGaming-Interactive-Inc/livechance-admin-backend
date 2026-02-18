import axios from 'axios'
import config from '../../configs/app.config'
import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    status: { type: 'string' },
    limit: { type: ['number', 'string'] },
    offset: { type: ['number', 'string'] }
  }
}

const constraints = ajv.compile(schema)

export default class ListBreezePayoutsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const userBackendUrl = config.get('user_backend_app_url')
      const serviceKey = config.get('internal_service_key')

      if (!userBackendUrl || !serviceKey) {
        return this.addError('ConfigError', 'User backend URL or internal service key not configured')
      }

      const params = new URLSearchParams()
      if (this.args.status) params.append('status', this.args.status)
      if (this.args.limit) params.append('limit', this.args.limit)
      if (this.args.offset) params.append('offset', this.args.offset)

      const response = await axios.get(
        `${userBackendUrl}/api/v1/internal/breeze/list-payouts?${params.toString()}`,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${serviceKey}`
          },
          timeout: 10000
        }
      )

      return response.data.data
    } catch (error) {
      console.error('List Breeze payouts error:', error.response?.data || error.message)
      return this.addError('SomethingWentWrongErrorType',
        `Failed to list Breeze payouts: ${error.response?.data?.errors?.[0]?.description || error.message}`)
    }
  }
}
