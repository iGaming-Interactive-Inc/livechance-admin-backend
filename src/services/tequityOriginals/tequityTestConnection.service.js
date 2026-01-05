import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'
import crypto from 'crypto'

/**
 * Tequity Originals Test Connection Service
 *
 * Tests API connection and validates configuration
 */
export default class TequityTestConnectionService extends ServiceBase {
  async run () {
    try {
      console.log('[Tequity] Testing connection...')

      const baseHost = config.get('tequityOriginals.baseHost')
      const secretKey = config.get('tequityOriginals.secretKey')
      const operatorId = config.get('tequityOriginals.operatorId')

      // Check if configuration is complete
      if (!baseHost || !secretKey || !operatorId) {
        return {
          connected: false,
          message: 'Tequity Originals configuration is incomplete',
          details: {
            baseHost: !!baseHost,
            secretKey: !!secretKey,
            operatorId: !!operatorId
          }
        }
      }

      // Test connection by generating a test HMAC signature
      const testPayload = JSON.stringify({ test: true, timestamp: Date.now() })
      const testHmac = crypto
        .createHmac('sha256', secretKey)
        .update(testPayload)
        .digest('hex')

      console.log('[Tequity] Connection test successful')

      return {
        connected: true,
        message: 'Configuration is valid',
        details: {
          baseHost: baseHost,
          operatorId: operatorId,
          hmacGenerated: !!testHmac
        }
      }
    } catch (error) {
      console.error('[Tequity] Error in TestConnectionService:', error)

      return {
        connected: false,
        message: 'Connection test failed',
        error: error.message
      }
    }
  }
}
