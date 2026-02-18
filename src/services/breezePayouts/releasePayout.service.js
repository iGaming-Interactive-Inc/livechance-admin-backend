import axios from 'axios'
import config from '../../configs/app.config'
import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    paymentGatewayTxnId: { type: 'string' }
  },
  required: ['paymentGatewayTxnId']
}

const constraints = ajv.compile(schema)

export default class ReleasePayoutService extends ServiceBase {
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

      const response = await axios.post(
        `${userBackendUrl}/api/v1/internal/breeze/release-payout`,
        { paymentGatewayTxnId: this.args.paymentGatewayTxnId },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${serviceKey}`
          },
          timeout: 15000
        }
      )

      return response.data.data
    } catch (error) {
      console.error('Release payout error:', error.response?.data || error.message)
      const errorMsg = error.response?.data?.errors?.[0]?.description || error.message
      return this.addError('SomethingWentWrongErrorType', `Failed to release payout: ${errorMsg}`)
    }
  }
}
