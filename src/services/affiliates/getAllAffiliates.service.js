import _ from 'lodash'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    affiliateCode: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all affiliates details
 * @export
 * @class GetAllAffiliatesService
 * @extends {ServiceBase}
 */
export default class GetAllAffiliatesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Affiliate: AffiliateModel,
        AffiliateCommisionSetting: AffiliateCommisionSettingModel,
        AffiliateStats: AffiliateStatsModel
      },
      sequelizeTransaction
    } = this.context

    const { offset, limit, affiliateCode } = this.args

    const whereCondition = {
      code: (affiliateCode && { [Op.iLike]: '%' + affiliateCode + '%' })
    }

    const filterAffiliate = _.omitBy(whereCondition, _.isNil)

    try {
      const affiliates = await AffiliateModel.findAndCountAll({
        where: filterAffiliate,
        include: [
          {
            model: AffiliateStatsModel,
            required: true,
            as: 'affiliateStats'
          },
          {
            model: AffiliateCommisionSettingModel,
            as: 'affiliateCommision'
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
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
