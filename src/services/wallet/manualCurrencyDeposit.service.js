import { plus } from 'number-precision'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import {
  PAYMENT_METHODS,
  TRANSACTION_STATUS,
  TRANSACTION_TYPES,
  USER_TYPES
} from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'string' },
    walletId: { type: 'string' },
    amount: { type: 'string' }
  },
  required: ['userId', 'walletId', 'amount']
}

const constraints = ajv.compile(schema)

/**
 * Provides the service to admin add currency into demo user wallet
 * @export
 * @class ManualCurrencyDeposit
 * @extends {ServiceBase}
 */
export default class ManualCurrencyDeposit extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const responseObject = {}

    const {
      userId,
      walletId,
      amount: depositAmount
    } = this.args

    const {
      dbModels: {
        Wallet: WalletModel,
        Transaction: TransactionModel
      },
      auth: { adminId },
      sequelizeTransaction
    } = this.context

    let paymentStatus, responseMessage
    const wallet = await WalletModel.findOne({
      where: { id: walletId, ownerType: USER_TYPES.USER, ownerId: userId },
      lock: { level: sequelizeTransaction.LOCK.UPDATE, of: WalletModel },
      transaction: sequelizeTransaction
    })

    if (wallet) {
      const {
        id: walletId,
        amount: walletAmount
      } = wallet

      const transactionObj = {
        actioneeType: USER_TYPES.ADMIN,
        actioneeId: adminId,
        amount: parseFloat(depositAmount),
        status: TRANSACTION_STATUS.SUCCESS,
        transactionType: TRANSACTION_TYPES.DEPOSIT,
        targetWalletId: walletId,
        paymentMethod: PAYMENT_METHODS.MANUAL_DEPOSIT
      }

      await TransactionModel.create(transactionObj, { transaction: sequelizeTransaction })

      await wallet.update({ amount: plus(walletAmount, parseFloat(depositAmount)) }, {
        transaction: sequelizeTransaction
      })
      paymentStatus = 'completed'
    } else {
      paymentStatus = 'failed'
      responseMessage = 'The  wallet address is not present in our database'
    }

    responseObject.message = responseMessage || 'Manual Deposit of currency is successfull'
    responseObject.status = paymentStatus

    return responseObject
  }
}
