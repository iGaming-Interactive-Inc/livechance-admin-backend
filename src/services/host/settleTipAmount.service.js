import { plus } from 'number-precision'
import { TRANSACTION_TYPES } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'
import CreateHostWalletTransactionCredit from '../transaction/createHostwalletTransactionCredit.service'

export default class SettleTipToWalletService extends ServiceBase {
  async run () {
    const { hostId } = this.args
    const {
      dbModels: {
        HostWallet: HostWalletModel
      },
      sequelizeTransaction
    } = this.context

    try {
      const wallet = await HostWalletModel.findOne({
        where: { ownerId: hostId, primary: true },
        attributes: ['id', 'amount', 'nonCashAmount'],
        transaction: sequelizeTransaction
      })
      if (wallet.nonCashAmount === 0) return this.addError('HostTipSettleErrorType')
      // create transaction in HostWalletTransaction
      await CreateHostWalletTransactionCredit.run({
        sourceWalletId: wallet.id,
        targetWalletId: wallet.id,
        amount: wallet.nonCashAmount,
        userId: null,
        hostId,
        debitTransactionId: null,
        transactionType: TRANSACTION_TYPES.SETTLE_TIP_MONEY
      }, this.context)

      wallet.amount = plus(wallet.amount, parseFloat(wallet.nonCashAmount))
      wallet.nonCashAmount = 0
      await wallet.save({ transaction: sequelizeTransaction })

      return { message: 'Wallet Updated Successfully' }
    } catch (e) { console.log(e) }
  }
}
