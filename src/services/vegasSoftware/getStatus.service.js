import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'

export default class GetStatusService extends ServiceBase {
  async run () {
    try {
      const apiKey = config.get('vegasSoftware.apiKey')
      const siteId = config.get('vegasSoftware.siteId')
      const gameLaunchBaseUrl = config.get('vegasSoftware.gameLaunchBaseUrl')
      const baseHost = config.get('vegasSoftware.baseHost')
      const secretKey = config.get('vegasSoftware.secretKey')
      console.log(apiKey, siteId, gameLaunchBaseUrl, baseHost, secretKey)
      const status = {
        integration: 'Vegas Software',
        status: 'active',
        timestamp: new Date().toISOString(),
        configuration: {
          baseHost: baseHost ? 'configured' : 'missing',
          apiKey: apiKey ? 'configured' : 'missing',
          secretKey: secretKey ? 'configured' : 'missing',
          siteId: siteId ? 'configured' : 'missing',
          gameLaunchBaseUrl: gameLaunchBaseUrl ? 'configured' : 'missing'
        },
        endpoints: {
          games: `${baseHost}/provider/get_aggregator_games`,
          gameLaunch: gameLaunchBaseUrl
        },
        walletCallbacks: {
          baseUrl: `${baseHost}/api/v1/vegas-software`,
          endpoints: [
            'POST /login',
            'POST /get_balance',
            'POST /debit',
            'POST /credit',
            'POST /refund'
          ]
        }
      }
      return {
        status: 'success',
        data: status
      }
    } catch (error) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
