import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    assetId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show Asset details
 * @export
 * @class GetAssetDetailsService
 * @extends {ServiceBase}
 */
export default class GetAssetDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Asset: AssetModel
      },
      sequelizeTransaction
    } = this.context

    const { assetId } = this.args

    const asset = await AssetModel.findOne({
      where: { id: assetId },
      transaction: sequelizeTransaction
    })
    return { asset: asset.toJSON() }
  }
}
