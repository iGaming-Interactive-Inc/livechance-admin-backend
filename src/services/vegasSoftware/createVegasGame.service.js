import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    game: { type: 'object' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new Vegas Software game
 * @export
 * @class CreateVegasGameService
 * @extends {ServiceBase}
 */
export default class CreateVegasGameService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        GameProvider: GameProviderModel,
        GameAggregator: GameAggregatorModel,
        GameCategory: GameCategoryModel,
        CasinoGame: CasinoGameModel
      },
      sequelizeTransaction
    } = this.context

    const { game } = this.args

    try {
      // Check if game already exists
      const checkGameExist = await CasinoGameModel.findOne({
        where: {
          gameName: game.name,
          gameCode: game.code
        }
      })

      if (checkGameExist) {
        console.log(`Vegas Software game ${game.name} already exists, skipping creation`)
        return {
          message: 'Vegas Software Game Already Exists',
          game: checkGameExist,
          existing: true
        }
      }

      // Find Vegas Software aggregator
      const aggregator = await GameAggregatorModel.findOne({
        where: { name: 'Vegas Software', status: true }
      })

      if (!aggregator) {
        return this.addError('VegasSoftwareAggregatorNotFound', 'Vegas Software aggregator not found')
      }

      // Find or create provider
      let provider = await GameProviderModel.findOne({
        where: {
          name: game.provider || 'Vegas Software',
          gameAggregatorId: aggregator.id,
          status: true
        }
      })

      if (!provider) {
        // Create default provider if not found
        provider = await GameProviderModel.create({
          name: game.provider || 'Vegas Software',
          code: (game.provider || 'VEGAS_SOFTWARE').toUpperCase().replace(/\s+/g, '_'),
          gameAggregatorId: aggregator.id,
          status: true
        }, { transaction: sequelizeTransaction })

        console.log(`Created default provider: ${provider.name}`)
      }

      // Find or create category
      let category = await GameCategoryModel.findOne({
        where: {
          gameCategory: game.game_type || 'casino',
          status: true
        }
      })

      if (!category) {
        // Create default category if not found
        category = await GameCategoryModel.create({
          gameCategory: game.game_type || 'casino',
          status: true,
          sortOrder: 999
        }, { transaction: sequelizeTransaction })

        console.log(`Created default category: ${category.gameCategory}`)
      }

      // Prepare game object
      const gameObj = {
        title: game.title || game.name,
        gameCategoryId: category.id,
        gameName: game.name,
        gameCode: game.code,
        hasDemo: game.has_demo !== false, // Default to true for Vegas Software
        providerId: provider.id,
        gameAggregatorId: aggregator.id,
        status: true,
        rtp: game.rtp || null,
        volatility: game.volatility || 'medium',
        hitRatio: game.hit_ratio || null,
        features: game.features ? { features: game.features } : null,
        themes: game.themes ? { themes: game.themes } : null,
        bonusTypes: game.bonus_types ? { bonus_types: game.bonus_types } : null,
        releaseDate: game.release_date || null,
        deprecationDate: game.deprecation_date || null,
        image: game.image || null,
        sortOrder: game.sort_order || 999,
        // Vegas Software specific fields
        launchParams: game.launch_params ? { launch_params: game.launch_params } : null,
        platforms: game.platforms ? { platforms: game.platforms } : null,
        modes: game.modes ? { modes: game.modes } : null,
        maxWin: game.max_win || null,
        minBet: game.min_bet || null,
        maxBet: game.max_bet || null,
        tags: game.tags ? { tags: game.tags } : null,
        freeSpinsConfig: game.free_spins_configuration
          ? { free_spins_configuration: game.free_spins_configuration }
          : null
      }

      // Create the game
      const newGame = await CasinoGameModel.create(gameObj, {
        transaction: sequelizeTransaction
      })

      console.log(`Vegas Software game ${game.name} created successfully`)

      return {
        message: 'Vegas Software Game Created Successfully',
        game: newGame,
        existing: false
      }
    } catch (e) {
      console.error('Error creating Vegas Software game:', e)
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
