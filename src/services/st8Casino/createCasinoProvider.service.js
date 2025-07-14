import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    developer: { type: 'object' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new casino provider
 * @export
 * @class CreateCasinoProviderService
 * @extends {ServiceBase}
 */
export default class CreateCasinoProviderService extends ServiceBase {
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

    const { developer } = this.args

    try {
      const checkProviderExist = await GameProviderModel.findOne({
        where: { name: developer.name, code: developer.code }
      })

      if (checkProviderExist) return this.addError('ProviderAlreadyExist')

      const aggregator = await GameAggregatorModel.findOne({
        where: { name: 'St8', status: true }
      })

      const providerObj = {
        code: developer.code,
        status: true,
        restrictedTerritories: { restricted_territories: developer.restricted_territories },
        gameAggregatorId: aggregator.id,
        name: developer.name
      }

      await GameProviderModel.create(providerObj, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'Provider Created Successfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
