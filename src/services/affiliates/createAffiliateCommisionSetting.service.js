import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    affiliateId: { type: 'string' },
    profitCommisionPercentage: { type: 'number' },
    wageredCommisionPercentage: { type: 'number' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new affiliate commision settings
 * @export
 * @class CreateAffiliateCommisionSettingService
 * @extends {ServiceBase}
 */
export default class CreateAffiliateCommisionSettingService extends ServiceBase {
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

    const { affiliateId, profitCommisionPercentage, wageredCommisionPercentage } = this.args

    const affiliate = await AffiliateModel.findOne({
      where: { id: affiliateId },
      transaction: sequelizeTransaction
    })

    if (!affiliate) {
      return this.addError('AffiliatesNotExistsErrorType', `affiliateCode: ${affiliateId} not exist exists`)
    }

    const affiliatesObj = {
      affiliateId,
      profitCommisionPercentage,
      wageredCommisionPercentage
    }

    try {
      const newAffilteCommisionSetting = await AffiliateCommisionSettingModel.create(affiliatesObj, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'Affiliate Commision setting Created Successfully',
        affiliate: newAffilteCommisionSetting.toJSON()
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Affiliate Creation failed')
    }
  }
}
