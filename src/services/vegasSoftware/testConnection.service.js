import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'

export default class TestConnectionService extends ServiceBase {
  async run () {
    try {
      const testPayload = {
        jsonrpc: '2.0',
        id: 0,
        method: 'get_aggregator_games',
        params: {
          api_key: config.get('vegasSoftware.apiKey'),
          site_id: config.get('vegasSoftware.siteId')
        }
      }

      const axios = require('axios')
      const response = await axios.post(
        `${config.get('vegasSoftware.baseHost')}/provider/get_aggregator_games`,
        testPayload,
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 10000
        }
      )

      if (response.data && !response.data.error) {
        return {
          success: true,
          message: 'Vegas Software API connection successful',
          responseTime: response.headers['x-response-time'] || 'N/A',
          gamesCount: response.data.result?.games?.length || 0,
          data: response.data
        }
      } else {
        return {
          success: false,
          message: 'Vegas Software API returned an error',
          error: response.data?.error,
          data: response.data
        }
      }
    } catch (error) {
      return {
        success: false,
        message: 'Vegas Software API connection test failed',
        error: error.message,
        data: error
      }
    }
  }
}
