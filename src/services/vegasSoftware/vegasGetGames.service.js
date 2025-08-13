import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import config from '../../configs/app.config'
import CreateVegasProviderService from './createVegasProvider.service'
import CreateCasinoCategoryService from '../st8Casino/createCasinoCategory.service'
import CreateVegasGameService from './createVegasGame.service'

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

      // Process games and create/update in database
      for (const game of games) {
        try {
          // Extract provider information from game
          const providerInfo = {
            name: game.provider || 'Vegas Software',
            code: game.provider || 'VEGAS_SOFTWARE'
          }

          // Create/update provider using Vegas-specific service
          const providerResult = await CreateVegasProviderService.execute(
            { provider: providerInfo },
            this.context
          )

          if (providerResult.successful) {
            console.log(`Provider ${providerInfo.name} processed successfully`)
          } else {
            console.warn(`Provider ${providerInfo.name} processing failed:`, providerResult.errors)
          }

          // Extract category information
          const categoryInfo = {
            name: game.game_type || 'casino',
            code: game.game_type || 'CASINO'
          }

          // Create/update category
          const categoryResult = await CreateCasinoCategoryService.execute(
            { category: categoryInfo },
            this.context
          )

          if (categoryResult.successful) {
            console.log(`Category ${categoryInfo.name} processed successfully`)
          } else {
            console.warn(`Category ${categoryInfo.name} processing failed:`, categoryResult.errors)
          }

          // Prepare game data for creation
          const gameData = {
            name: game.game_name,
            code: game.game_id?.toString() || game.game_name,
            title: game.title || game.game_name,
            description: game.description,
            game_type: game.game_type,
            rtp: game.rtp,
            volatility: game.volatality || 'medium',
            features: game.game_features || [],
            themes: [],
            bonus_types: [],
            has_demo: true, // Vegas Software games typically have demo mode
            image: game.image_url,
            launch_params: game.launch_params,
            platforms: game.platforms,
            modes: game.modes,
            max_win: game.maximum_winning,
            min_bet: game.free_spins_configuration?.coin_values?.[0] || 0.1,
            max_bet: game.free_spins_configuration?.coin_values?.[game.free_spins_configuration.coin_values.length - 1] || 100,
            tags: game.tags || [],
            free_spins_configuration: game.free_spins_configuration || null
          }

          // Create/update game using Vegas-specific service
          const gameResult = await CreateVegasGameService.execute(
            { game: gameData },
            this.context
          )

          if (gameResult.successful) {
            console.log(`Game ${gameData.name} processed successfully`)
          } else {
            console.warn(`Game ${gameData.name} processing failed:`, gameResult.errors)
          }
        } catch (gameError) {
          console.error(`Error processing game ${game.game_name}:`, gameError)
          // Continue with next game instead of failing entire process
        }
      }

      console.log('---------======================= VegasGetGamesService ---- END =======================---------')
      return {
        message: `Successfully processed ${games.length} games from Vegas Software`,
        gamesCount: games.length,
        data: responseObject.data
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
