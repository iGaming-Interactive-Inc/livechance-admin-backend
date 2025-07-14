import { TRANSACTION_STATUS } from "../../libs/constants"
import ServiceBase from "../../libs/serviceBase"

export default class CreateHostWalletTransactionCredit extends ServiceBase {
  async run () {
    const {
      dbModels: {
        HostWalletTransaction: HostWalletTransactionModel
      },
      sequelizeTransaction
    } = this.context

    const {
      amount,
      userId,
      hostId,
      sourceWalletId,
      targetWalletId,
      debitTransactionId,
      transactionType
    } = this.args

      let creditTransactionData = await HostWalletTransactionModel.create({
        sourceWalletId,
        targetWalletId,
        amount,
        userId,
        hostId,
        debitTransactionId,
        status: TRANSACTION_STATUS.COMPLETED,
        transactionType
      }, { transaction: sequelizeTransaction })
    
    return creditTransactionData
  }
}
