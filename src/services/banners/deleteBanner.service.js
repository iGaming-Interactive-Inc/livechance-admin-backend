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
 * Provides service for the deleting banner
 * @export
 * @class DeleteBannerService
 * @extends {ServiceBase}
 */
export default class DeleteBannerService extends ServiceBase {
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

    if (!banner) {
      return this.addError('BannerNotExistsErrorType', `bannerId: ${bannerId}`)
    }

    await BannerModel.destroy({
      where: { id: bannerId },
      paranoid: true,
      transaction: sequelizeTransaction
    })

    return {
      message: 'Banner Deleted Successfully'
    }
  }
}
