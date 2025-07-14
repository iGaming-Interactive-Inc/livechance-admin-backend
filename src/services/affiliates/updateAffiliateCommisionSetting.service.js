import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    profitCommisionPercentage: { type: 'number' },
    wageredCommisionPercentage: { type: 'number' },
    affiliateId: { type: 'string' }
  },
  required: ['affiliateId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating affiliate commision settings
 * @export
 * @class UpdateAffiliateCommisionService
 * @extends {ServiceBase}
 */
export default class UpdateAffiliateCommisionService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Affiliate: AffiliateModel,
        AffiliateCommisionSetting: AffiliateCommisionSettingModel
      },
      sequelizeTransaction
    } = this.context

    const { profitCommisionPercentage, wageredCommisionPercentage, affiliateId } = this.args

    const affiliate = await AffiliateModel.findOne({
      where: { id: affiliateId },
      transaction: sequelizeTransaction
    })

    if (!affiliate) {
      return this.addError('AffiliatesNotExistsErrorType', `affiliateCode: ${affiliateId} not exist exists`)
    }
    const affiliateCommision = await AffiliateCommisionSettingModel.update({
      profitCommisionPercentage,
      wageredCommisionPercentage
    }, {
      where: { affiliateId: affiliateId },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!affiliateCommision) {
      return this.addError('AffiliatesCommisionNotExistsErrorType', `affiliateId: ${affiliateId}`)
    }

    return { message: 'Affiliates commision settings updated' }
  }
}
