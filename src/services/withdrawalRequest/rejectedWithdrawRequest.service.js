import { plus } from 'number-precision'
import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import config from '../../configs/app.config'
import ajv from '../../libs/ajv'
import { EMAIL_TEMPLATE_CATEGORY, TRANSACTION_STATUS, WITHDRAW_REQUEST_STATUS } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    withdrawRequestId: { type: 'string' },
    comment: { type: 'string' }
  },
  required: ['withdrawRequestId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to reject withdraw request user has created
 * @class RejectedWithdrawRequestService
 * @extends {ServiceBase}
 */
export default class RejectedWithdrawRequestService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        WithdrawRequest: WithdrawRequestModel,
        PaymentTransaction: PaymentTransactionModel,
        Wallet: WalletModel,
        CrmTemplate: CrmTemplateModel,
        User: UserModel,
        Currency: CurrencyModel
      },
      auth: { id: adminId },
      sequelizeTransaction
    } = this.context

    const withdrawRequestId = this.args.withdrawRequestId

    const withdrawRequestDetail = await WithdrawRequestModel.findOne({
      where: { id: withdrawRequestId },
      transaction: sequelizeTransaction
    })

    withdrawRequestDetail.status = WITHDRAW_REQUEST_STATUS.REJECTED
    withdrawRequestDetail.actioneeType = 'ADMIN'
    withdrawRequestDetail.actioneeId = adminId
    await withdrawRequestDetail.save({ transaction: sequelizeTransaction })

    const transaction = await PaymentTransactionModel.findOne({
      where: { transactionId: withdrawRequestDetail.transactionId },
      transaction: sequelizeTransaction
    })

    if (!transaction) {
      return this.addError('TransactionNotFoundErrorType', 'Transaction Not Found')
    }

    await PaymentTransactionModel.update(
      { status: TRANSACTION_STATUS.FAILED, isSuccess: false, comments: this.args.comment },
      {
        where: { transactionId: withdrawRequestDetail.transactionId },
        transaction: sequelizeTransaction
      }
    )

    const walletInfo = await WalletModel.findOne({
      where: { id: transaction.sourceWalletId },
      lock: { level: sequelizeTransaction.LOCK.UPDATE, of: WalletModel },
      include: [
        {
          attributes: ['code'],
          model: CurrencyModel,
          as: 'currency'
        }
      ],
      transaction: sequelizeTransaction
    })

    if (!walletInfo) {
      return this.addError('WalletNotFoundErrorType', 'Wallet not found')
    }

    const primaryCurrencyWallet = await WalletModel.findOne({
      where: { ownerId: walletInfo.ownerId, primary: true },
      lock: { level: sequelizeTransaction.LOCK.UPDATE, of: WalletModel },
      transaction: sequelizeTransaction
    })
    if (!primaryCurrencyWallet) {
      return this.addError('PrimaryWalletNotFoundErrorType')
    }

    const user = await UserModel.findOne({
      where: { id: walletInfo.ownerId },
      transaction: sequelizeTransaction
    })

    const crmTemplate = await CrmTemplateModel.findOne({
      where: {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_REJECTED
      },
      transaction: sequelizeTransaction
    })

    if (!crmTemplate) {
      this.addError('SomethingWentWrongErrorType', 'Email template not found.')
      return
    }

    const emailData = {
      email: user.email,
      name: user.userName || 'User',
      amount: withdrawRequestDetail.amount,
      currencyCode: walletInfo.currency.code
    }

    await axios.post(`${config.get('game_engine_url')}/api/v1/mail/send-mail`, {
      email: user.email,
      crmId: crmTemplate.id,
      emailDynamicData: emailData
    })

    await primaryCurrencyWallet.reload({ lock: { level: sequelizeTransaction.LOCK.UPDATE, of: WalletModel }, transaction: sequelizeTransaction })
    const balancePrimaryWallet = plus(+primaryCurrencyWallet.amount, +transaction.convertedAmount)
    await primaryCurrencyWallet.set({ amount: balancePrimaryWallet }).save({ transaction: sequelizeTransaction })
    return {
      message: 'withdraw request has been rejected by admin'
    }
  }
}
