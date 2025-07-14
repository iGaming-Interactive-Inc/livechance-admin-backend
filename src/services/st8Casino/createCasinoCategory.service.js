import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    category: { type: 'object' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new casino category
 * @export
 * @class CreateCasinoCategoryService
 * @extends {ServiceBase}
 */
export default class CreateCasinoCategoryService extends ServiceBase {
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

    const { category } = this.args

    try {
      const checkCategoryExist = await GameCategoryModel.findOne({
        where: { gameCategory: category.name }
      })

      if (checkCategoryExist) return this.addError('CategoryAlreadyExist')

      const categoryObj = {
        gameCategory: category.name,
        status: true,
        type: category.type
      }
      await GameCategoryModel.create(categoryObj, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'Category Created Successfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
