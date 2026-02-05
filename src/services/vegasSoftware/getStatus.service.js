/**
 * Vegas Software Integration Status Service
 *
 * Purpose:
 * - Report current integration status and configuration presence for
 *   Vegas Software.
 * - Provide reference endpoints and wallet callback routes.
 *
 * Output:
 * - `{ status: 'success', data: { integration, status, timestamp, configuration, endpoints, walletCallbacks } }`
 * - On error: standardized error via `addError`.
 */
import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'

export default class GetStatusService extends ServiceBase {
  /**
   * Return integration status and configuration readiness flags.
   */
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
        // Configuration readiness: marks each required value as configured/missing
        configuration: {
          baseHost: baseHost ? 'configured' : 'missing',
          apiKey: apiKey ? 'configured' : 'missing',
          secretKey: secretKey ? 'configured' : 'missing',
          siteId: siteId ? 'configured' : 'missing',
          gameLaunchBaseUrl: gameLaunchBaseUrl ? 'configured' : 'missing'
        },
        // Reference endpoints for aggregator games and game launch base URL
        endpoints: {
          games: `${baseHost}/provider/get_aggregator_games`,
          gameLaunch: gameLaunchBaseUrl
        },
        // Wallet callback endpoints expected by the integration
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
