import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    gameCategoryIds: { type: 'array', items: { type: 'string' } }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to update casino category sort order
 * @export
 * @class UpdateSortOrderService
 * @extends {ServiceBase}
 */
export default class UpdateSortOrderService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        GameCategory: GameCategoryModel
      },
      sequelizeTransaction
    } = this.context

    const { gameCategoryIds } = this.args

    try {
      const gameCategories = await GameCategoryModel.findAll({
        transaction: sequelizeTransaction,
        order: [['id', 'ASC']]
      })

      const allCategoryIds = gameCategories.map(category => category.id)
      const missingIds = gameCategoryIds.filter(id => !allCategoryIds.includes(id))
      if (missingIds.length > 0) {
        return this.addError('InvalidCategoryIdsError', 'Some game category IDs are invalid')
      }

      await Promise.all(
        gameCategoryIds.map((id, index) => {
          const category = gameCategories.find((cat) => cat.id === id)
          if (category) {
            return category.update(
              { sortOrder: index + 1 },
              { transaction: sequelizeTransaction }
            )
          } else {
            return this.addError(`Category with ID ${id} not found.`)
          }
        })
      )

      return {
        message: 'Categories Order Updated Successfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
