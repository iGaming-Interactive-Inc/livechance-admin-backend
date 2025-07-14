import ajv from '../../libs/ajv'
import { TRANSACTION_TYPES } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'
import CreateHostWalletTransactionCredit from '../transaction/createHostwalletTransactionCredit.service'

const schema = {
  type: 'object',
  properties: {
    hostId: { type: 'string' },
    amount: {
      type: 'number',
      minimum: 0
    }
  }
}

const constraints = ajv.compile(schema)

export default class AddMoneyToWalletService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { hostId, amount } = this.args
    const {
      dbModels: {
        HostWallet: HostWalletModel
      },
      sequelizeTransaction
    } = this.context
    const wallet = await HostWalletModel.findOne({
      where: { ownerId: hostId, primary: true },
      attributes: ['id', 'amount'],
      lock: { level: sequelizeTransaction.LOCK.UPDATE, of: HostWalletModel },
      transaction: sequelizeTransaction
    })
    if (!wallet) return this.addError('HostNotFoundErrorType')

    const updatedWallet = await wallet.update({ amount: wallet.amount + +amount }, { transaction: sequelizeTransaction })
    if (!updatedWallet) return this.addError('SomethingWentWrongErrorType')

    // create transaction in HostWalletTransaction
    await CreateHostWalletTransactionCredit.run({
      sourceWalletId: wallet.id,
      targetWalletId: wallet.id,
      amount,
      userId: null,
      hostId,
      debitTransactionId: null,
      transactionType: TRANSACTION_TYPES.DEPOSIT_MONEY_TO_WALLET
    }, this.context)

    return { message: 'Wallet Updated Successfully' }
  }
}
