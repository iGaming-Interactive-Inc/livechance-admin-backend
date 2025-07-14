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
 * Provides service to show affiliate commision
 * @export
 * @class GetAffiliateCommisionService
 * @extends {ServiceBase}
 */
export default class GetAffiliateCommisionService extends ServiceBase {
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

    const { offset, limit, affiliateCode } = this.args

    const whereCondition = {
      code: (affiliateCode && { [Op.iLike]: '%' + affiliateCode + '%' })
    }

    const filterAffiliates = _.omitBy(whereCondition, _.isNil)

    const affiliate = await AffiliateCommisionSettingModel.findAndCountAll({
      include: [{
        model: AffiliateModel,
        where: filterAffiliates,
        as: 'affiliates'
      }],
      limit,
      offset,
      transaction: sequelizeTransaction
    })
    return { affiliate }
  }
}
