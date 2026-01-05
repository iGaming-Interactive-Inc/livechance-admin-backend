import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'

/**
 * Tequity Originals Get Configuration Service
 *
 * Returns current configuration with masked sensitive data
 */
export default class TequityGetConfigurationService extends ServiceBase {
  async run () {
    try {
      console.log('[Tequity] Getting configuration...')

      const configuration = {
        baseHost: config.get('tequityOriginals.baseHost'),
        secretKey: config.get('tequityOriginals.secretKey') ? '***configured***' : 'missing',
        operatorId: config.get('tequityOriginals.operatorId'),
        walletId: config.get('tequityOriginals.walletId'),
        gameLaunchBaseUrl: config.get('tequityOriginals.gameLaunchBaseUrl'),
        minBet: config.get('tequityOriginals.minBet'),
        maxBet: config.get('tequityOriginals.maxBet'),
        maxExposure: config.get('tequityOriginals.maxExposure'),
        environment: process.env.NODE_ENV || 'development'
      }

      console.log('[Tequity] Configuration retrieved successfully')
      return configuration
    } catch (error) {
      console.error('[Tequity] Error in GetConfigurationService:', error)
      return this.addError('GetConfigurationError', error.message)
    }
  }
}
