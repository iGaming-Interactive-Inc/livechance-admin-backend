import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    categoryId: { type: 'string' },
    status: { type: 'boolean' }
  },
  required: ['status', 'categoryId']
}

const constraints = ajv.compile(schema)

/**
 * Service for the update game category status
 * @export
 * @class UpdateCategoryStatusService
 * @extends {ServiceBase}
 */
export default class UpdateCategoryStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { GameCategory: GameCategoryModel },
      sequelizeTransaction
    } = this.context

    const { status, categoryId } = this.args

    const category = await GameCategoryModel.update({
      status
    }, {
      where: { id: categoryId },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!category) {
      return this.addError('CategoryUpdateFailErrorType', `categoryId: ${categoryId}`)
    }

    return { message: 'Game Category status updated successfully' }
  }
}
