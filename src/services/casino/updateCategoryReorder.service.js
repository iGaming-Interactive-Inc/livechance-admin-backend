import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'

const schema = {
  type: 'object',
  properties: {
    categoryName: { type: 'string' }
  },
  required: ['categoryName'],
  additionalProperties: false
}

const constraints = ajv.compile(schema)

/**
 * Provides service to update casino games' category based on categoryName
 * @export
 * @class UpdateCategoryReorderService
 * @extends {ServiceBase}
 */
export default class UpdateCategoryReorderService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { GameCategory: GameCategoryModel, CasinoGame: CasinoGameModel },
      sequelizeTransaction
    } = this.context

    const { categoryName } = this.args

    try {
      const targetCategory = await GameCategoryModel.findOne({
        where: { game_category: categoryName },
        transaction: sequelizeTransaction
      })

      if (!targetCategory) {
        return this.addError('NotFoundError', `${categoryName} category not found`)
      }

      const targetCategoryId = targetCategory.id

      // const bonusBuyCategory = await GameCategoryModel.findOne({
      //   where: { game_category: 'Bonus Buy' },
      //   transaction: sequelizeTransaction
      // })

      // if (!bonusBuyCategory) {
      //   return this.addError('NotFoundError', 'Bonus Buy category not found')
      // }

      // const bonusBuyCategoryId = bonusBuyCategory.id

      const gamesToUpdate = await CasinoGameModel.findAll({
        where: {
          game_name: {
            [Op.iLike]: `%${categoryName}%`
          }
        },
        transaction: sequelizeTransaction
      })

      await Promise.all(gamesToUpdate.map(async (game) => {
        await game.update({ gameCategoryId: targetCategoryId }, { transaction: sequelizeTransaction })
      }))

      return {
        message: 'Games Category Updated Successfully'
      }
    } catch (e) {
      console.error(e)
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
