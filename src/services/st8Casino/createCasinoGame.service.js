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
 * Provides service to create new casino Game
 * @export
 * @class CreateCasinoGameService
 * @extends {ServiceBase}
 */
export default class CreateCasinoGameService extends ServiceBase {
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
      const checkGameExist = await CasinoGameModel.findOne({
        where: { gameName: game.name, gameCode: game.code }
      })

      if (checkGameExist) return this.addError('CasinoGameAlreadyExist')

      const aggregator = await GameAggregatorModel.findOne({
        where: { name: 'St8', status: true }
      })

      const provider = await GameProviderModel.findOne({
        where: { name: game.developer, status: true }
      })

      const category = await GameCategoryModel.findOne({
        where: { gameCategory: game.category, status: true }
      })

      const gameObj = {
        title: game.name,
        gameCategoryId: category.id,
        gameName: game.name,
        gameCode: game.code,
        hasDemo: game.fun_mode,
        providerId: provider.id,
        gameAggregatorId: aggregator.id,
        status: true,
        rtp: game.rtp,
        volatility: game.volatility,
        hitRatio: game.hit_ratio,
        features: { features: game.features },
        themes: { themes: game.themes },
        bonusTypes: { bonus_types: game.bonus_types },
        releaseDate: game.release_date,
        deprecationDate: game.deprecation_date,
        image: `https://luckmedia.link/${game.code}/thumb.webp`
      }

      await CasinoGameModel.create(gameObj, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'Casino Game Created Successfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
