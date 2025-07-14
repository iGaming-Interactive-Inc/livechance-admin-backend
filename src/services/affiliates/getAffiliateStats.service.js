import ajv from '../../libs/ajv'
import { TRANSACTION_STATUS, TRANSACTION_TYPES } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    affiliatedBy: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show associated users stats of given affiliate code
 * @export
 * @class GetAffiliateStatsService
 * @extends {ServiceBase}
 */
export default class GetAffiliateStatsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        User: UserModel,
        Affiliate: AffiliateModel,
        AffiliateCommisionSetting: AffiliateCommisionSettingModel,
        Transaction: TransactionModel
      },
      sequelizeTransaction
    } = this.context

    const { affiliatedBy } = this.args

    const affiliate = await AffiliateModel.findOne({
      where: {
        code: affiliatedBy
      },
      transaction: sequelizeTransaction
    })

    if (!affiliate) {
      return this.addError('AffiliatesNotExistsErrorType', `affiliateCode: ${affiliatedBy} not exist exists`)
    }

    const totalCustomWin = await TransactionModel.sum('amount', {
      where: {
        transactionType: TRANSACTION_TYPES.WIN,
        status: TRANSACTION_STATUS.SUCCESS
      },
      include: [{
        model: UserModel,
        where: { affiliatedBy },
        attributes: ['id', 'userName', 'email', 'active'],
        as: 'user'
      }],
      group: ['user.id'],
      transaction: sequelizeTransaction
    })

    const totalCustomBet = await TransactionModel.sum('amount', {
      where: {
        transactionType: TRANSACTION_TYPES.BET,
        status: TRANSACTION_STATUS.SUCCESS
      },
      include: [{
        model: UserModel,
        where: { affiliatedBy },
        attributes: ['id', 'userName', 'email', 'active'],
        as: 'user'
      }],
      group: ['user.id'],
      transaction: sequelizeTransaction
    })

    const totalSystemProfit = totalCustomBet - totalCustomWin

    const commisionSettingsInfo = await AffiliateCommisionSettingModel.findOne({
      where: {
        affiliateId: affiliate.id
      },
      transaction: sequelizeTransaction
    })

    if (!commisionSettingsInfo) {
      return 'Commision settings is not set for affiliates'
    }

    const affiliatesProfitCommision = (commisionSettingsInfo.profitCommisionPercentage / 100) * totalSystemProfit
    const affiliatesWageredCommision = (commisionSettingsInfo.wageredCommisionPercentage / 100) * totalCustomBet

    return {
      totalCustomWin,
      totalCustomBet,
      totalSystemProfit,
      affiliatesProfitCommision,
      affiliatesWageredCommision
    }
  }
}
