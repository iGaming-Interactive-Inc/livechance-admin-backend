import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    providersIds: { type: 'array', items: { type: 'string' } }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to update provider sort order
 * @export
 * @class UpdateProviderSortOrderService
 * @extends {ServiceBase}
 */
export default class UpdateProviderSortOrderService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        GameProvider: GameProviderModel
      },
      sequelizeTransaction
    } = this.context

    const { providersIds } = this.args

    try {
      const providers = await GameProviderModel.findAll({
        transaction: sequelizeTransaction,
        order: [['id', 'ASC']]
      })

      const allProviderIds = providers.map(pro => pro.id)
      const missingIds = providersIds.filter(id => !allProviderIds.includes(id))
      if (missingIds.length > 0) {
        return this.addError('InvalidProviderIdsError', 'Some provider IDs are invalid')
      }

      await Promise.all(
        providersIds.map((id, index) => {
          const provider = providers.find((pro) => pro.id === id)
          if (provider) {
            return provider.update(
              { sortOrder: index + 1 },
              { transaction: sequelizeTransaction }
            )
          } else {
            return this.addError(`Provider with ID ${id} not found.`)
          }
        })
      )

      return {
        message: 'Providers Order Updated Successfully'
      }
    } catch (e) {
      console.log(e)
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
