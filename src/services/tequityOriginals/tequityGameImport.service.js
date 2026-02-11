import config from '../../configs/app.config'
import axios from 'axios'
import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'
import crypto from 'crypto'

/**
 * Tequity Originals Game Import Service
 *
 * This service handles bulk import of games from Tequity Originals.
 * It fetches games, creates/updates providers, categories, and games
 * in the local database.
 *
 * Note: Tequity Originals might provide games list via API or manual configuration.
 * This implementation assumes an API endpoint exists. Adjust based on actual integration.
 */
export default class TequityGameImportService extends ServiceBase {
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
      console.log('Starting Tequity Originals game import...')

      // Step 1: Fetch games from Tequity Originals API
      // Note: Adjust this based on actual Tequity API documentation
      const games = await this.fetchGamesFromTequityOriginals()

      if (!games || games.length === 0) {
        return this.addError('NoTequityGamesFound', 'No games found from Tequity Originals API.')
      }

      return await this.importGames(games)
    } catch (error) {
      console.error('Error in Tequity Originals game import:', error)
      return this.addError('ImportError', error.message)
    }
  }

  /**
   * Import games into database
   */
  async importGames (games) {
    try {
      // Step 1: Create Tequity Originals aggregator
      const tequityOriginalsAggregator = await this.createAggregator('Tequity Originals')

      // Step 2: Create provider with name 'tequity'
      const providerName = 'tequity'
      await this.createProvider([providerName], tequityOriginalsAggregator)
      this.importStats.uniqueProviders = 1
      this.importStats.totalGames = games.length
      console.log(`Found ${games.length} games to import under provider 'tequity'`)

      // Step 3: Create categories
      const categories = ['tequity_originals']
      const uniqueCategories = [...new Set(categories)]
      await this.createCategory(uniqueCategories)

      // Step 4: Process each game
      // All games will be assigned to 'tequity' provider
      for (const game of games) {
        try {
          const checkGameExist = await this.context.sequelize.models.CasinoGame.findOne({
            where: {
              gameCode: game.game
            }
          })

          if (!checkGameExist) {
            await this.createGame(game, tequityOriginalsAggregator)
            this.importStats.newGames++
          }
          // else {
          //   // Update existing game
          //   await this.updateGame(checkGameExist, game)
          //   this.importStats.updatedGames++
          // }
        } catch (error) {
          console.error(`Error processing game ${game.game}:`, error)
          this.importStats.errors.push({
            gameId: game.game,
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
      console.error('Error importing games:', error)
      return this.addError('ImportError', error.message)
    }
  }

  /**
   * Create or get existing aggregator
   */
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

  /**
   * Create providers
   */
  async createProvider (providers, tequityOriginalsAggregator) {
    for (const provider of providers) {
      const checkProviderExist = await this.context.sequelize.models.GameProvider.findOne({
        where: {
          name: provider
        }
      })

      if (!checkProviderExist) {
        await this.context.sequelize.models.GameProvider.create({
          name: provider,
          code: provider.toLowerCase().replace(/\s+/g, '_'),
          status: true,
          gameAggregatorId: tequityOriginalsAggregator.id
        })
      }
    }
  }

  /**
   * Create categories
   */
  async createCategory (categories) {
    for (const category of categories) {
      const checkCategoryExist = await this.context.sequelize.models.GameCategory.findOne({
        where: {
          gameCategory: { [Op.eq]: category }
        }
      })

      if (!checkCategoryExist) {
        const categoryId = await this.context.sequelize.models.GameCategory.count() + 1
        await this.context.sequelize.models.GameCategory.create({
          id: categoryId,
          gameCategory: category,
          type: 'tequity-casino',
          status: true,
          isVisible: true
        })
        this.importStats.newCategories++
      }
    }
  }

  /**
   * Fetch games from Tequity Originals API
   * Note: Adjust based on actual API documentation
   */
  async fetchGamesFromTequityOriginals () {
    try {
      const baseHost = config.get('tequityOriginals.baseHost')

      if (!baseHost) {
        console.log('No Tequity Originals API host configured. Using default games.')
        return null
      }

      // Prepare request body
      const requestBody = {
        operator: config.get('tequityOriginals.operatorId')
      }

      // Generate HMAC signature for authentication
      // IMPORTANT: HMAC must be calculated from the ACTUAL request body being sent
      const payload = JSON.stringify(requestBody)
      const secretKey = config.get('tequityOriginals.secretKey')
      const hmacSignature = crypto
        .createHmac('sha256', secretKey)
        .update(payload)
        .digest('hex')

      console.log('Fetching games from Tequity Originals API...')
      // console.log('Request body:', payload)
      // console.log('HMAC signature:', hmacSignature)

      // Adjust endpoint based on actual API
      // Note: axios.post(url, data, config) - data is 2nd arg, config (headers, timeout) is 3rd arg
      const response = await axios.post(
        `${baseHost}/wallet/${config.get('tequityOriginals.walletId')}/availableGames`,
        requestBody,
        {
          headers: {
            'Content-Type': 'application/json',
            'X-Server-Authorization': hmacSignature
          },
          timeout: 60000 // 60 seconds timeout
        }
      )

      if (!response.data || response.data.error) {
        throw new Error(`Tequity Originals API error: ${response.data?.error?.message || 'Unknown error'}`)
      }

      const TEQUITY_SUPPORTED_GAMES = [
        'dice',
        'diamonds',
        'mines',
        'limbo',
        'keno',
        'wheel',
        'plinko',
        'hilo',
        'videopoker',
        'dragonstower',
        'blackjack',
        'crash',
        'baccarat',
        'crosstheroad',
        'roulette',
        'slider'
      ]
      const allGamesOfTequity = (response.data.games || response.data).filter(game => game.provider.toLowerCase() === 'tequity')
      const games = allGamesOfTequity.filter(game => TEQUITY_SUPPORTED_GAMES.includes(game.type) || TEQUITY_SUPPORTED_GAMES.includes(game.game))

      console.log(`Successfully fetched ${games.length} games from Tequity Originals`)
      return games
    } catch (error) {
      console.error('Error fetching games from Tequity Originals:', error.message)
      // Return null to use default games
      return null
    }
  }

  /**
   * Create new game in database
   */
  async createGame (game, tequityOriginalsAggregator) {
    try {
      const gameId = await this.context.sequelize.models.CasinoGame.count() + 1

      // Always use 'tequity' provider for all Tequity Originals games
      const providerId = await this.context.sequelize.models.GameProvider.findOne({
        where: {
          name: { [Op.eq]: 'tequity' }
        }
      })

      const categoryId = await this.context.sequelize.models.GameCategory.findOne({
        where: {
          gameCategory: 'tequity_originals'
        }
      })

      await this.context.sequelize.models.CasinoGame.create({
        id: gameId,
        title: game.title || game.game,
        gameName: game.title || game.game,
        gameCode: game.game,
        providerId: providerId ? providerId.id : null,
        gameCategoryId: categoryId ? categoryId.id : null,
        gameAggregatorId: tequityOriginalsAggregator ? tequityOriginalsAggregator.id : null,
        thumbnail: null, // Tequity doesn't provide thumbnails in this API
        description: null, // Tequity doesn't provide descriptions in this API
        status: 1, // Default to active
        isVisible: true,
        isFeatured: false,
        rtp: 95,
        extraData: {
          importedAt: new Date().toISOString(),
          originalData: game
        }
      })

      console.log(`Created game: ${game.title}`)
    } catch (error) {
      console.error('Error creating game:', error)
      throw error
    }
  }

  /**
   * Update existing game in database
   */
  async updateGame (existingGame, gameData) {
    try {
      await existingGame.update({
        gameName: gameData.title || existingGame.gameName,
        title: gameData.title || existingGame.title,
        // Keep existing thumbnail and description as API doesn't provide them
        extraData: {
          ...existingGame.extraData,
          lastUpdated: new Date().toISOString(),
          originalData: gameData
        }
      })

      console.log(`Updated game: ${existingGame.gameName}`)
    } catch (error) {
      console.error('Error updating game:', error)
      throw error
    }
  }
}
