import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import config from '../../configs/app.config'

export default class VegasGetGamesService extends ServiceBase {
  async run () {
    console.log('---------======================== VegasGetGamesService ---- START =======================---------')
    const responseObject = {}

    try {
      // Prepare request payload for Vegas Software API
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

      // Check if response has error
      if (getGamesResponse.data.error) {
        console.error('Vegas Software API error:', getGamesResponse.data.error)
        return this.addError('VegasSoftwareAPIError', `API Error: ${getGamesResponse.data.error.message}`)
      }

      // Check if response has result and games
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
        // API error response
        console.error('API Error Response:', error.response.data)
        return this.addError('VegasSoftwareAPIError', `API Error: ${error.response.status} - ${error.response.statusText}`)
      } else if (error.request) {
        // Network error
        console.error('Network Error:', error.request)
        return this.addError('VegasSoftwareNetworkError', 'Network error while connecting to Vegas Software API')
      } else {
        // Other error
        console.error('Other Error:', error.message)
        return this.addError('VegasSoftwareError', `Error: ${error.message}`)
      }
    }
  }
}
