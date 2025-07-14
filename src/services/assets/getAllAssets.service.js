import ServiceBase from '../../libs/serviceBase'

/**
 * Provides service to show all asset details
 * @export
 * @class GetAllAssetsService
 * @extends {ServiceBase}
 */
export default class GetAllAssetsService extends ServiceBase {
  async run () {
    const {
      dbModels: {
        Asset: AssetModel
      },
      sequelizeTransaction
    } = this.context

    try {
      const assets = await AssetModel.findAll({
        order: [['createdAt', 'DESC']],
        transaction: sequelizeTransaction
      })

      return {
        assets: assets.map(asset => asset?.toJSON()) || []
      }
    } catch (error) {
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
