import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    affiliateId: { type: 'string' },
    affiliateCode: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all affiliates settlement details
 * @export
 * @class GetAllAffiliatesSettlementService
 * @extends {ServiceBase}
 */
export default class GetAllAffiliatesSettlementService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Affiliate: AffiliateModel,
        AffiliateSettlement: AffiliateSettlementModel
      },
      sequelizeTransaction
    } = this.context

    const { offset, limit, affiliateId, affiliateCode } = this.args
    let affiliateQuery

    const whereCondition = {
      affiliateId: affiliateId
    }

    if (affiliateCode) {
      affiliateQuery = { code: (affiliateCode && { [Op.iLike]: '%' + affiliateCode + '%' }) }
    } else {
      affiliateQuery = { status: 'ACTIVE' }
    }

    const filterAffiliate = _.omitBy(whereCondition, _.isNil)

    try {
      const affiliates = await AffiliateSettlementModel.findAndCountAll({
        where: filterAffiliate,
        include: [
          {
            model: AffiliateModel,
            where: affiliateQuery,
            required: true,
            as: 'affiliates'
          }
        ],
        limit,
        offset,
        order: [['createdAt', 'DESC']],
        transaction: sequelizeTransaction
      })

      return {
        count: affiliates.count,
        rows: affiliates.rows.map(affiliate => affiliate?.toJSON()) || []
      }
    } catch (error) {
      console.log(error)
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
