import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    provider: { type: 'object' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new Vegas Software provider
 * @export
 * @class CreateVegasProviderService
 * @extends {ServiceBase}
 */
export default class CreateVegasProviderService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        GameProvider: GameProviderModel,
        GameAggregator: GameAggregatorModel
      },
      sequelizeTransaction
    } = this.context

    const { provider } = this.args

    try {
      // Check if provider already exists
      const checkProviderExist = await GameProviderModel.findOne({
        where: {
          name: provider.name,
          code: provider.code
        }
      })

      if (checkProviderExist) {
        console.log(`Provider ${provider.name} already exists, skipping creation`)
        return {
          message: 'Provider already exists',
          provider: checkProviderExist,
          existing: true
        }
      }

      // Find or create Vegas Software aggregator
      let aggregator = await GameAggregatorModel.findOne({
        where: { name: 'Vegas Software', status: true }
      })

      if (!aggregator) {
        // Create Vegas Software aggregator if it doesn't exist
        aggregator = await GameAggregatorModel.create({
          name: 'Vegas Software',
          code: 'VEGAS_SOFTWARE',
          status: true,
          description: 'Vegas Software Game Aggregator'
        }, { transaction: sequelizeTransaction })

        console.log('Created Vegas Software aggregator')
      }

      // Prepare provider object
      const providerObj = {
        code: provider.code || provider.name.toUpperCase().replace(/\s+/g, '_'),
        status: true,
        restrictedTerritories: provider.restricted_territories
          ? { restricted_territories: provider.restricted_territories }
          : null,
        gameAggregatorId: aggregator.id,
        name: provider.name,
        logo: provider.logo || null,
        sortOrder: provider.sort_order || 999
      }

      // Create the provider
      const newProvider = await GameProviderModel.create(providerObj, {
        transaction: sequelizeTransaction
      })

      console.log(`Vegas Software provider ${provider.name} created successfully`)

      return {
        message: 'Vegas Software Provider Created Successfully',
        provider: newProvider,
        existing: false
      }
    } catch (e) {
      console.error('Error creating Vegas Software provider:', e)
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
