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
 * Provides service for the deleting affiliate
 * @export
 * @class DeleteAffiliateService
 * @extends {ServiceBase}
 */
export default class DeleteAffiliateService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Affiliate: AffiliateModel },
      sequelizeTransaction
    } = this.context

    const { affiliateId } = this.args

    const affiliate = await AffiliateModel.findOne({
      where: { id: affiliateId },
      transaction: sequelizeTransaction
    })

    if (!affiliate) {
      return this.addError('AffiliateNotExistsErrorType', `affiliateId: ${affiliateId}`)
    }

    await AffiliateModel.destroy({
      where: { id: affiliateId },
      paranoid: true,
      cascade: true,
      transaction: sequelizeTransaction
    })

    return {
      message: 'Affiliate Deleted Successfully'
    }
  }
}
