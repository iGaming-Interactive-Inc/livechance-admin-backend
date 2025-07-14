import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    affiliateStatus: { type: 'string' },
    affiliateId: { type: 'string' }
  },
  required: ['affiliateStatus', 'affiliateId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating affiliate status
 * @export
 * @class UpdateAffiliateStatusService
 * @extends {ServiceBase}
 */
export default class UpdateAffiliateStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Affiliate: AffiliateModel },
      sequelizeTransaction
    } = this.context

    const { affiliateStatus, affiliateId } = this.args

    const affiliate = await AffiliateModel.update({
      status: affiliateStatus
    }, {
      where: { id: affiliateId },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!affiliate) {
      return this.addError('AffiliatesNotExistsErrorType', `affiliateId: ${affiliateId}`)
    }

    return { message: 'Affiliates Status updated' }
  }
}
