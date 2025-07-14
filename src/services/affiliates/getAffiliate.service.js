import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    affiliateId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show affiliate details
 * @export
 * @class GetAffiliateDetailsService
 * @extends {ServiceBase}
 */
export default class GetAffiliateDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Affiliate: AffiliateModel,
        AffiliateStats: AffiliateStatsModel
      },
      sequelizeTransaction
    } = this.context

    const { affiliateId } = this.args

    const affiliate = await AffiliateModel.findOne({
      where: {
        id: affiliateId
      },
      include:
        [{
          model: AffiliateStatsModel,
          required: true,
          as: 'affiliateStats'
        }],
      transaction: sequelizeTransaction
    })
    return { affiliate: affiliate.toJSON() }
  }
}
