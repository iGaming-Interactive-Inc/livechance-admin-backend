import ajv from '../../libs/ajv'
import { v4 as uuidv4 } from 'uuid'
import ServiceBase from '../../libs/serviceBase'
import { SETTLEMENT_STATUS, TRANSACTION_STATUS } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    affiliateId: { type: 'string' },
    settlementId: { type: 'string' }
  },
  required: ['affiliateId', 'settlementId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the set affiliate commision
 * @export
 * @class SetAffiliateCommisionService
 * @extends {ServiceBase}
 */
export default class SetAffiliateCommisionService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Affiliate: AffiliateModel,
        AffiliateSettlement: AffiliateSettlementModel,
        AffiliateTransaction: AffiliateTransactionModel
      },
      sequelizeTransaction
    } = this.context

    const { affiliateId, settlementId } = this.args

    const affiliate = await AffiliateModel.findOne({
      where: { id: affiliateId },
      transaction: sequelizeTransaction
    })

    if (!affiliate) {
      return this.addError('AffiliatesNotExistsErrorType', `affiliateCode: ${affiliateId} not exist exists`)
    }

    const settleAffiliate = await AffiliateSettlementModel.findOne({
      where: { affiliateId, status: SETTLEMENT_STATUS.PENDING, settlementId },
      transaction: sequelizeTransaction
    })
    if (!settleAffiliate) {
      return this.addError('AffiliatesSettlementNotExistsErrorType', `affiliateId: ${affiliateId}`)
    }

    settleAffiliate.status = SETTLEMENT_STATUS.COMPLETED
    await settleAffiliate.save({ transaction: sequelizeTransaction })

    await AffiliateTransactionModel.create({
      affiliateId: affiliate.id,
      transactionId: uuidv4(),
      profitCommisionAmount: settleAffiliate.profitCommisionAmount,
      wageredCommisionAmount: settleAffiliate.wageredCommisionAmount,
      status: TRANSACTION_STATUS.SUCCESS,
      comments: 'Settlement Completed Transaction Created',
      transactionDate: Date.now()
    },
    { transaction: sequelizeTransaction })

    return { settleAffiliate, message: 'Affiliates commision settled successfully' }
  }
}
