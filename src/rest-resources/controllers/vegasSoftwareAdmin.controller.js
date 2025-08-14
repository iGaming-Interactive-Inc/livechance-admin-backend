import VegasGameImportService from '../../services/vegasSoftware/vegasGameImport.service'
import config from '../../configs/app.config'
import { sendResponse } from '../../helpers/response.helpers'
import VegasGetGamesService from '../../services/vegasSoftware/vegasGetGames.service'

/**
 * Vegas Software Admin Controller
 *
 * Handles administrative operations for Vegas Software integration
 * including game imports, provider management, and system configuration
 */
export default class VegasSoftwareAdminController {
  /**
   * Import games from Vegas Software API
   */
  static async importGames (req, res, next) {
    try {
      console.log('Admin requested Vegas Software game import')

      const { result, successful, errors } = await VegasGameImportService.execute({}, req.context)

      if (successful) {
        sendResponse({ req, res, next }, {
          result,
          successful,
          serviceErrors: errors
        })
      } else {
        res.status(400).json({
          error: true,
          message: 'Game import failed',
          details: errors
        })
      }
    } catch (error) {
      console.error('Error in Vegas Software game import:', error)
      next(error)
    }
  }

  /**
   * Get Vegas Software games
   */
  static async getGames (req, res, next) {
    try {
      const { result, successful, errors } = await VegasGetGamesService.execute({}, req.context)
      if (successful) {
        res.status(200).json(result)
      } else {
        res.status(400).json({
          error: true,
          message: 'Game import failed',
          details: errors
        })
      }
    } catch (error) {
      console.error('Error in Vegas Software game import:', error)
      next(error)
    }
  }
  /**
   * Get Vegas Software integration status
   */
  static async getStatus (req, res, next) {
    try {
      const status = {
        integration: 'Vegas Software',
        status: 'active',
        timestamp: new Date().toISOString(),
        configuration: {
          baseHost: config.get('vegasSoftware.baseHost') ? 'configured' : 'missing',
          apiKey: config.get('vegasSoftware.apiKey') ? 'configured' : 'missing',
          secretKey: config.get('vegasSoftware.secretKey') ? 'configured' : 'missing',
          siteId: config.get('vegasSoftware.siteId') ? 'configured' : 'missing',
          gameLaunchBaseUrl: config.get('vegasSoftware.gameLaunchBaseUrl') ? 'configured' : 'missing'
        },
        endpoints: {
          games: `${config.get('vegasSoftware.baseHost')}/provider/get_aggregator_games`,
          gameLaunch: config.get('vegasSoftware.gameLaunchBaseUrl')
        },
        walletCallbacks: {
          baseUrl: `${req.protocol}://${req.get('host')}/api/v1/vegas-software`,
          endpoints: [
            'POST /login',
            'POST /get_balance',
            'POST /debit',
            'POST /credit',
            'POST /refund'
          ]
        }
      }

      res.status(200).json(status)
    } catch (error) {
      console.error('Error getting Vegas Software status:', error)
      next(error)
    }
  }

  /**
   * Test Vegas Software API connection
   */
  static async testConnection (req, res, next) {
    try {
      console.log('Testing Vegas Software API connection...')

      // Test the get_aggregator_games endpoint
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
        res.status(200).json({
          success: true,
          message: 'Vegas Software API connection successful',
          responseTime: response.headers['x-response-time'] || 'N/A',
          gamesCount: response.data.result?.games?.length || 0
        })
      } else {
        res.status(400).json({
          success: false,
          message: 'Vegas Software API returned an error',
          error: response.data?.error
        })
      }
    } catch (error) {
      console.error('Vegas Software API connection test failed:', error)
      res.status(500).json({
        success: false,
        message: 'Vegas Software API connection test failed',
        error: error.message
      })
    }
  }

  /**
   * Get Vegas Software configuration
   */
  static async getConfiguration (req, res, next) {
    try {
      const configuration = {
        baseHost: config.get('vegasSoftware.baseHost'),
        apiKey: config.get('vegasSoftware.apiKey') ? '***configured***' : 'missing',
        secretKey: config.get('vegasSoftware.secretKey') ? '***configured***' : 'missing',
        siteId: config.get('vegasSoftware.siteId'),
        gameLaunchBaseUrl: config.get('vegasSoftware.gameLaunchBaseUrl'),
        environment: process.env.NODE_ENV || 'development'
      }

      res.status(200).json(configuration)
    } catch (error) {
      console.error('Error getting Vegas Software configuration:', error)
      next(error)
    }
  }

  /**
   * Health check for Vegas Software integration
   */
  static async healthCheck (req, res, next) {
    try {
      const health = {
        status: 'ok',
        service: 'Vegas Software Admin Integration',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        features: [
          'Game Import',
          'Provider Management',
          'Category Management',
          'API Connection Testing',
          'Configuration Management'
        ],
        endpoints: [
          'POST /admin/vegas-software/import-games',
          'GET /admin/vegas-software/status',
          'GET /admin/vegas-software/test-connection',
          'GET /admin/vegas-software/configuration',
          'GET /admin/vegas-software/health'
        ]
      }

      res.status(200).json(health)
    } catch (error) {
      console.error('Error in Vegas Software health check:', error)
      next(error)
    }
  }
}
