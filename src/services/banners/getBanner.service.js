import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    bannerId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show banner details
 * @export
 * @class GetBannerDetailsService
 * @extends {ServiceBase}
 */
export default class GetBannerDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Banner: BannerModel
      },
      sequelizeTransaction
    } = this.context

    const { bannerId } = this.args

    const banner = await BannerModel.findOne({
      where: { id: bannerId },
      transaction: sequelizeTransaction
    })
    return { banner: banner?.toJSON() }
  }
}
