import ServiceBase from '../../libs/serviceBase'

/**
 * Provides service to show all Aggregators
 * @export
 * @class GetAllAggregatorsService
 * @extends {ServiceBase}
 */
export default class GetAllAggregatorsService extends ServiceBase {
  async run () {
    const {
      dbModels: { GameAggregator: GameAggregatorModel },
      sequelizeTransaction
    } = this.context

    const aggregatorDetails = await GameAggregatorModel.findAndCountAll({
      transaction: sequelizeTransaction
    })

    return aggregatorDetails
  }
}
