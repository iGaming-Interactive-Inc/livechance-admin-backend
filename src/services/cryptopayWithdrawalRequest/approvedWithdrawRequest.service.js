import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import axios from 'axios'
import config from '../../configs/app.config'
import { WITHDRAW_REQUEST_STATUS } from '../../libs/constants'
import { createSignature } from '../../helpers/cryptoPaySignature.helpers'

const schema = {
  type: 'object'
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

    try {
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

      if (!withdrawRequestDetail) {
        return this.addError('WithdrawRequestNotFoundErrorType')
      }

      withdrawRequestDetail.status = WITHDRAW_REQUEST_STATUS.APPROVED
      withdrawRequestDetail.actioneeType = 'ADMIN'
      withdrawRequestDetail.actioneeId = adminId
      await withdrawRequestDetail.save({ transaction: sequelizeTransaction })

      const chargedCurrencyAmount = await PaymentTransactionModel.findOne({
        where: { transactionId: withdrawRequestDetail.transactionId }
      })

      const value = chargedCurrencyAmount.chargedAmount
      const roundedValue = value.toFixed(2)

      const data = JSON.stringify({
        charged_amount: roundedValue,
        received_currency: chargedCurrencyAmount.receivedCurrency,
        charged_currency: chargedCurrencyAmount.chargeCurrency,
        address: withdrawRequestDetail.walletAddress,
        network: chargedCurrencyAmount.network,
        force_commit: 'true'
      })

      const apiKey = config.get('cryptopay.cryptopay_api_key')

      const date = new Date().toISOString()
      const signature = await createSignature(data, 'POST', '/api/coin_withdrawals', date)
      try {
        const response = await axios.default.post(
          'https://business-sandbox.cryptopay.me/api/coin_withdrawals',
          data,
          {
            headers: {
              Authorization: 'HMAC ' + apiKey + ':' + signature,
              Date: date,
              'Content-Type': 'application/json'
            }
          }
        )

        await PaymentTransactionModel.update(
          {
            paymentGatewayTxnId: response.data.data.id,
            receivedAmount: response.data.data.received_amount,
            moreDetails: response.data.data
          },
          {
            where: { transactionId: withdrawRequestDetail.transactionId },
            transaction: sequelizeTransaction
          }
        )
      } catch (error) {
        if (error.response) {
          const errorDetails = error.response.data.error.details[0]
          errorDetails.errorCode = '422'
          throw error
          // console.log('Error response--------:', error.response)
        } else if (error.request) {
          console.log('Error Request------:', error.request)
        } else {
          console.log('Error Message--------:', error.message)
        }
      }

      return {
        amount: withdrawRequestDetail.amount,
        currency: withdrawRequestDetail.walletDetails.currency.code,
        address: withdrawRequestDetail.walletAddress,
        autoConfirm: true,
        message: 'Withdraw request has been accepted by admin'
      }
    } catch (error) {
      console.log('Error Response Data:', error.response)
      console.error('Error approving withdraw request:', error)
      if (error.response.data.error.details[0].errorCode) { throw error } else { throw new Error('An error occurred while processing the withdraw request. Please try again later.') }
    }
  }
}
