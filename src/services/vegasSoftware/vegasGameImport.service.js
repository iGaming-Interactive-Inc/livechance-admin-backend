import config from '../../configs/app.config'
import axios from 'axios'
import CreateVegasProviderService from './createVegasProvider.service'
import CreateCasinoCategoryService from '../casino/createCasinoCategory.service'
import CreateVegasGameService from './createVegasGame.service'
import ServiceBase from '../../libs/serviceBase'

/**
 * Vegas Software Game Import Service
 *
 * This service handles bulk import of games from Vegas Software API.
 * It fetches games, creates/updates providers, categories, and games
 * in the local database.
 */
export default class VegasGameImportService extends ServiceBase {
  constructor (args, context) {
    super(args, context)
    this.importStats = {
      totalGames: 0,
      newGames: 0,
      updatedGames: 0,
      newProviders: 0,
      newCategories: 0,
      errors: []
    }
  }

  async run () {
    try {
      console.log('Starting Vegas Software game import...')

      // Step 1: Fetch games from Vegas Software API
      const games = await this.fetchGamesFromVegasSoftware()
      if (!games || games.length === 0) {
        return this.addError('NoGamesFoundError', 'No games found from Vegas Software API')
      }

      this.importStats.totalGames = games.length
      console.log(`Found ${games.length} games to import`)

      // Step 2: Process each game
      for (const game of games) {
        try {
          await this.processGame(game)
        } catch (error) {
          console.error(`Error processing game ${game.game_id}:`, error)
          this.importStats.errors.push({
            gameId: game.game_id,
            error: error.message
          })
        }
      }

      // Step 3: Return import results
      return {
        successful: true,
        result: {
          message: 'Game import completed successfully',
          stats: this.importStats
        }
      }
    } catch (error) {
      console.error('Error in Vegas Software game import:', error)
      return this.addError('ImportError', error.message)
    }
  }

  /**
   * Fetch games from Vegas Software API
   */
  async fetchGamesFromVegasSoftware () {
    try {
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
      const response = await axios.post(
        `${config.get('vegasSoftware.baseHost')}/provider/get_aggregator_games`,
        requestPayload,
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 60000 // 60 seconds timeout for bulk import
        }
      )

      if (!response.data || response.data.error) {
        throw new Error(`Vegas Software API error: ${response.data?.error?.message || 'Unknown error'}`)
      }

      // Parse JSON-RPC 2.0 response
      const result = response.data.result
      if (!result || !Array.isArray(result.games)) {
        throw new Error('Invalid response format from Vegas Software API')
      }

      console.log(`Successfully fetched ${result.games.length} games from Vegas Software`)
      return result.games
    } catch (error) {
      console.error('Error fetching games from Vegas Software:', error)
      throw new Error(`Failed to fetch games: ${error.message}`)
    }
  }

  /**
   * Process individual game import
   */
  async processGame (game) {
    try {
      console.log(`Processing game: ${game.game_id} - ${game.game_name}`)

      // Step 1: Create/Update Vegas Software provider
      const providerInfo = {
        name: 'Vegas Software',
        code: 'vegassoftware',
        type: 'aggregator',
        status: 'active',
        config: {
          baseUrl: config.get('vegasSoftware.baseHost'),
          apiKey: config.get('vegasSoftware.apiKey'),
          siteId: config.get('vegasSoftware.siteId'),
          gameLaunchBaseUrl: config.get('vegasSoftware.gameLaunchBaseUrl')
        }
      }

      const providerResult = await CreateVegasProviderService.execute(
        { provider: providerInfo },
        this.context
      )

      if (providerResult.successful) {
        if (providerResult.result.isNew) {
          this.importStats.newProviders++
        }
      } else {
        throw new Error(`Failed to create provider: ${providerResult.errors?.[0]?.message}`)
      }

      // Step 2: Create/Update game category
      const categoryInfo = {
        name: game.category_name || 'Slots',
        code: game.category_code || 'slots',
        description: game.category_description || 'Slot games from Vegas Software',
        status: 'active',
        parentId: null,
        sortOrder: 1
      }

      const categoryResult = await CreateCasinoCategoryService.execute(
        { category: categoryInfo },
        this.context
      )

      if (categoryResult.successful) {
        if (categoryResult.result.isNew) {
          this.importStats.newCategories++
        }
      } else {
        throw new Error(`Failed to create category: ${categoryResult.errors?.[0]?.message}`)
      }

      // Step 3: Create/Update game
      const gameData = {
        gameId: game.game_id,
        name: game.game_name,
        description: game.game_description || '',
        providerId: providerResult.result.provider.id,
        categoryId: categoryResult.result.category.id,
        status: 'active',
        gameType: game.game_type || 'slots',
        volatility: game.volatility || 'medium',
        rtp: game.rtp || 96.0,
        minBet: game.min_bet || 0.01,
        maxBet: game.max_bet || 1000.0,
        maxMultiplier: game.max_multiplier || 1000,
        features: game.features || [],
        thumbnails: game.thumbnails || [],
        gameConfig: {
          vegasSoftwareId: game.game_id,
          launchUrl: game.launch_url || null,
          demoUrl: game.demo_url || null,
          mobileSupported: game.mobile_supported !== false,
          desktopSupported: game.desktop_supported !== false,
          languages: game.languages || ['en'],
          currencies: game.currencies || ['USD'],
          jurisdictions: game.jurisdictions || []
        },
        metadata: {
          releaseDate: game.release_date || null,
          lastUpdated: new Date(),
          importSource: 'vegas_software',
          importTimestamp: new Date()
        }
      }

      const gameResult = await CreateVegasGameService.execute(
        { game: gameData },
        this.context
      )

      if (gameResult.successful) {
        if (gameResult.result.isNew) {
          this.importStats.newGames++
          console.log(`✓ New game imported: ${game.game_name}`)
        } else {
          this.importStats.updatedGames++
          console.log(`✓ Game updated: ${game.game_name}`)
        }
      } else {
        throw new Error(`Failed to create game: ${gameResult.errors?.[0]?.message}`)
      }
    } catch (error) {
      console.error(`Error processing game ${game.game_id}:`, error)
      throw error
    }
  }

  /**
   * Get import statistics
   */
  getImportStats () {
    return this.importStats
  }

  /**
   * Reset import statistics
   */
  resetImportStats () {
    this.importStats = {
      totalGames: 0,
      newGames: 0,
      updatedGames: 0,
      newProviders: 0,
      newCategories: 0,
      errors: []
    }
  }
}
