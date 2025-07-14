import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import Coinpayments from 'coinpayments'
import config from '../../configs/app.config'
import { WITHDRAW_REQUEST_STATUS } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    withdrawRequestId: { type: 'string' }
  },
  required: ['withdrawRequestId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to approve withdraw request user has created
 * @class ApprovedWithdrawRequestService
 * @extends {ServiceBase}
 */
export default class ApprovedWithdrawRequestService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Wallet: WalletModel,
        WithdrawRequest: WithdrawRequestModel,
        PaymentTransaction: PaymentTransactionModel,
        Currency: CurrencyModel
      },
      auth: { id: adminId },
      sequelizeTransaction
    } = this.context

    const withdrawRequestId = this.args.withdrawRequestId

    const withdrawRequestDetail = await WithdrawRequestModel.findOne({
      where: { id: withdrawRequestId },
      include: [{
        model: WalletModel,
        required: true,
        as: 'walletDetails',
        include: [{
          model: CurrencyModel,
          required: true,
          as: 'currency'
        }]
      }],
      transaction: sequelizeTransaction
    })

    withdrawRequestDetail.status = WITHDRAW_REQUEST_STATUS.APPROVED
    withdrawRequestDetail.actioneeType = 'ADMIN'
    withdrawRequestDetail.actioneeId = adminId
    await withdrawRequestDetail.save({ transaction: sequelizeTransaction })

    const ipnUrl = `${config.get('user_backend_app_url')}/api/v1/coin-payment/withdraw-callback`
    // const ipnUrl = 'https://60e0-2401-4900-1c19-c8b7-fdee-c519-8d32-76f5.in.ngrok.io/
    // `${config.get('user_frontend_app_url')}/api/v1/coin-payment/deposit-callback'`

    const options = {
      key: config.get('coin_payments.public_key'),
      secret: config.get('coin_payments.secret')
    }

    const client = new Coinpayments(options)

    const callbackConfigOptions = {
      amount: withdrawRequestDetail.amount,
      currency: withdrawRequestDetail.walletDetails.currency.code,
      ipn_url: ipnUrl,
      auto_confirm: 1,
      address: withdrawRequestDetail.walletAddress
    }

    const { id: paymentGatewayTxnId } = await client.createWithdrawal(callbackConfigOptions)

    await PaymentTransactionModel.update(
      { paymentGatewayTxnId },
      {
        where: { transactionId: withdrawRequestDetail.transactionId },
        transaction: sequelizeTransaction
      }
    )

    return {
      amount: withdrawRequestDetail.amount,
      currency: withdrawRequestDetail.walletDetails.currency.code,
      address: withdrawRequestDetail.walletAddress,
      ipnUrl: ipnUrl,
      autoConfirm: true,
      message: 'withdraw request has been accepted by admin'
    }
  }
}
