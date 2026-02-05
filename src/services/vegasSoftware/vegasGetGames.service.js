/**
 * Vegas Software — Get Aggregator Games Service
 *
 * Purpose:
 * - Call the Vegas Software JSON-RPC endpoint `get_aggregator_games` to retrieve
 *   the list of available aggregator games.
 * - Return a structured success payload or standardized error via ServiceBase.
 *
 * Notes:
 * - Credentials and host configuration are read from `app.config` under `vegasSoftware`.
 * - Network and API errors are differentiated for clearer diagnostics.
 */
import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import config from '../../configs/app.config'

/**
 * Service that calls Vegas Software's `get_aggregator_games` endpoint and
 * returns structured results or standardized errors via `ServiceBase.addError`.
 *
 * Inputs: none (uses configuration from `app.config`).
 * Success Output:
 *   {
 *     successful: true,
 *     message: string,
 *     gamesCount: number,
 *     games: Array,
 *     data: raw API response
 *   }
 * Error Output:
 *   ServiceBase error object via `addError(code, message)`.
 */
export default class VegasGetGamesService extends ServiceBase {
  /**
   * Execute the fetch for aggregator games.
   * Returns success payload or a typed error via `addError`.
   */
  async run () {
    console.log('---------======================== VegasGetGamesService ---- START =======================---------')
    const responseObject = {}

    try {
      // Prepare JSON-RPC request payload for Vegas Software API
      const requestPayload = {
        jsonrpc: '2.0',
        id: 0,
        method: 'get_aggregator_games',
        params: {
          api_key: config.get('vegasSoftware.apiKey'),
          site_id: config.get('vegasSoftware.siteId')
        }
      }

      console.log('Fetching games from Vegas Software API...')
      console.log('Request payload:', JSON.stringify(requestPayload, null, 2))

      // Invoke provider endpoint; 30s timeout suitable for non-bulk reads
      const getGamesResponse = await axios.post(
        `${config.get('vegasSoftware.baseHost')}/provider/get_aggregator_games`,
        requestPayload,
        {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 30000 // 30 second timeout
        }
      )

      console.log('Vegas Software API response received')
      responseObject.data = getGamesResponse.data

      // Handle explicit API error from JSON-RPC response
      if (getGamesResponse.data.error) {
        console.error('Vegas Software API error:', getGamesResponse.data.error)
        return this.addError('VegasSoftwareAPIError', `API Error: ${getGamesResponse.data.error.message}`)
      }

      // Validate presence of `result.games` array
      if (!getGamesResponse.data.result || !getGamesResponse.data.result.games) {
        console.log('No games found in response')
        return { message: 'No games available from Vegas Software' }
      }

      const games = getGamesResponse.data.result.games
      console.log(`Found ${games.length} games from Vegas Software`)

      console.log('---------======================= VegasGetGamesService ---- END =======================---------')
      return {
        message: `Successfully processed ${games.length} games from Vegas Software`,
        gamesCount: games.length,
        games: games,
        data: responseObject.data,
        successful: true
      }
    } catch (error) {
      console.error('Error in VegasGetGamesService:', error)

      if (error.response) {
        // API responded with an error status (non-2xx)
        console.error('API Error Response:', error.response.data)
        return this.addError('VegasSoftwareAPIError', `API Error: ${error.response.status} - ${error.response.statusText}`)
      } else if (error.request) {
        // Request was made but no response received (network/connectivity)
        console.error('Network Error:', error.request)
        return this.addError('VegasSoftwareNetworkError', 'Network error while connecting to Vegas Software API')
      } else {
        // Any other error during request construction or processing
        console.error('Other Error:', error.message)
        return this.addError('VegasSoftwareError', `Error: ${error.message}`)
      }
    }
  }
}
