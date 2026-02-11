import config from '../../configs/app.config'
import axios from 'axios'
import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'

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
      newCategories: 0,
      uniqueProviders: 0,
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

      // Step 2: Create Vegas Software aggregator
      const vegasSoftwareAggregator = await this.createAggregator('Vegas Software')

      // Step 3: Create providers
      const providers = games.map(game => game.provider)
      const uniqueProviders = [...new Set(providers)]
      this.importStats.uniqueProviders = uniqueProviders.length
      await this.createProvider(uniqueProviders, vegasSoftwareAggregator)
      this.importStats.totalGames = games.length
      console.log(`Found ${games.length} games to import and ${uniqueProviders.length} unique providers`)

      // Step 4: Create categories
      const categories = games.map(game => game.game_type)
      const uniqueCategories = [...new Set(categories)]
      await this.createCategory(uniqueCategories)

      // Step 2: Process each game
      for (const game of games) {
        try {
          const checkGameExist = await this.context.sequelize.models.CasinoGame.findOne({
            where: {
              gameCode: game.game_id.toString()
            }
          })
          if (!checkGameExist) {
            await this.createGame(game)
          }
        } catch (error) {
          console.error(`Error processing game ${game.game_id}:`, error)

          this.importStats.errors.push({
            gameId: game.game_id,
            error: error.message,
            fatal: false
          })
        }
      }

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

  async createAggregator (name) {
    const checkAggregatorExist = await this.context.sequelize.models.GameAggregator.findOne({
      where: {
        name: name
      }
    })
    if (checkAggregatorExist) {
      return checkAggregatorExist.toJSON()
    } else {
      const aggregatorId = await this.context.sequelize.models.GameAggregator.count() + 1
      const createAggregator = await this.context.sequelize.models.GameAggregator.create({
        id: aggregatorId,
        name: name,
        status: true
      })
      return createAggregator.toJSON()
    }
  }

  async createProvider (providers, vegasSoftwareAggregator) {
    for (const name of providers) {
      await this.context.sequelize.models.GameProvider.findOrCreate({
        where: { name },
        defaults: {
          name,
          code: name,
          status: true,
          gameAggregatorId: vegasSoftwareAggregator.id
        }
      })
    }
  }

  async createCategory (categories) {
    for (const gameCategory of categories) {
      await this.context.sequelize.models.GameCategory.findOrCreate({
        where: { gameCategory },
        defaults: {
          gameCategory,
          type: 'casino',
          status: true,
          isVisible: true
        }
      })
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
  async createGame (game) {
    try {
      // console.log(`Processing game: ${game.game_id} - ${game.game_name}`,game)
      const provider = await this.context.sequelize.models.GameProvider.findOne({
        where: {
          name: { [Op.eq]: game.provider }
        },
        attributes: ['id', 'gameAggregatorId'],
        raw: true
      })
      const category = await this.context.sequelize.models.GameCategory.findOne({
        where: {
          gameCategory: { [Op.eq]: game.game_type }
        },
        attributes: ['id'],
        raw: true
      })

      if (!provider) {
        throw new Error(`ProviderNotFound: ${game.provider}`)
      }
      if (!category) {
        throw new Error(`CategoryNotFound: ${game.game_type}`)
      }

      const createdGame = await this.context.sequelize.models.CasinoGame.create({
        title: game.game_name || game.title,
        image: game.image_url,
        gameCategoryId: category.id,
        gameName: game.game_name || game.title,
        gameCode: String(game.game_id),
        hasDemo: Array.isArray(game.modes) ? game.modes.includes('Demo') : false,
        providerId: provider.id,
        gameAggregatorId: provider.gameAggregatorId,
        status: Boolean(game.status ?? true),
        rtp: game.rtp,
        volatility: this.mapVolatilityToNumber(game.volatility ?? game.volatality),
        features: Array.isArray(game.game_features) ? game.game_features : [],
        themes: Array.isArray(game.game_themes) ? game.game_themes : [],
        bonusTypes: Array.isArray(game.game_bonus_types) ? game.game_bonus_types : [],
        similarGamesCategory: Array.isArray(game.tags) ? game.tags : []
      })
      return createdGame.toJSON()
    } catch (error) {
      console.error('Error creating game:', error)
      throw new Error(`Failed to create game: ${error.message}`)
    }
  }

  /**
   * Extract error message from service result errors
   * @param {object} errors - Service errors object
   * @returns {string} - Formatted error message
   */
  extractErrorMessage (errors) {
    if (!errors) return 'Unknown error'

    // Handle different error formats
    if (Array.isArray(errors)) {
      return errors.map(err => err.message || err).join(', ')
    }

    if (typeof errors === 'object') {
      const errorMessages = []
      for (const [serviceErrors] of Object.entries(errors)) {
        if (Array.isArray(serviceErrors)) {
          errorMessages.push(...serviceErrors)
        } else if (typeof serviceErrors === 'string') {
          errorMessages.push(serviceErrors)
        } else if (typeof serviceErrors === 'object') {
          errorMessages.push(...Object.values(serviceErrors))
        }
      }
      return errorMessages.join(', ')
    }

    return String(errors)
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
      newCategories: 0,
      errors: []
    }
  }

  mapVolatilityToNumber (volatility) {
    if (!volatility) return 1 // Default to medium

    const volatilityMap = {
      low: 1,
      medium: 2,
      high: 3,
      Low: 1,
      Medium: 2,
      High: 3
    }

    return volatilityMap[volatility] || 1
  }
}
