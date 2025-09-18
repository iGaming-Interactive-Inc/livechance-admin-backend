import { minus } from 'number-precision'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
// import WalletEmitter
import moment from 'moment'
import {
  // PAYMENT_GATEWAY,
  PAYMENT_METHODS,
  TRANSACTION_STATUS,
  TRANSACTION_TYPES,
  USER_TYPES
} from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'string' },
    amount: { type: 'string' },
    reason: { type: 'string' },
    currencyId: { type: 'string' }
  },
  required: ['amount', 'userId', 'reason', 'currencyId']
}

const constraints = ajv.compile(schema)

/**
 * Provides the service to accept the deposit callback from coin payment
 * @export
 * @class DepositCallback
 * @extends {ServiceBase}
 */
export default class CreateDebitBalanceAdjustmentService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    // const responseObject = {}

    const {
      amount,
      userId,
      reason,
      currencyId
    } = this.args

    const {
      dbModels: {
        Wallet: WalletModel,
        PaymentTransaction: PaymentTransactionModel,
        Currency: CurrencyModel
        // User: UserModel
      },
      sequelizeTransaction
    } = this.context

    // const user = await UserModel.findOne({
    //   where: {
    //     id: userId
    //   },
    //   include:
    //         [{
    //           model: WalletModel,
    //           required: false,
    //           as: 'wallets',
    //           include: [
    //             {
    //               model: CurrencyModel,
    //               required: false,
    //               as: 'currency'
    //             }
    //           ]
    //         }],
    //   transaction: sequelizeTransaction
    // })

    // const userWallet = user.wallets?.length ? user.wallets.filter(item => item.primary === true)[0] : null

    const primaryCurrency = await CurrencyModel.findOne({
      where: { id: Number(currencyId) }
    })
    console.log('✌️primaryCurrency --->', primaryCurrency)

    const primaryCurrencyWallet = await WalletModel.findOne({
      where: { ownerId: userId, currencyId: Number(currencyId) },
      lock: { level: sequelizeTransaction.LOCK.UPDATE, of: WalletModel },
      transaction: sequelizeTransaction
    })
    console.log('✌️primaryCurrencyWallet --->', primaryCurrencyWallet)

    const transactionObj = {
      actioneeType: USER_TYPES.ADMIN,
      actioneeId: userId,
      amount,
      targetWalletId: primaryCurrencyWallet.id,
      status: TRANSACTION_STATUS.SUCCESS,
      paymentMethod: PAYMENT_METHODS.BALANCE_ADJUSTMENT,
      paymentGateway: 'balance-adjustment',
      transactionType: TRANSACTION_TYPES.MANUAL_WITHDRAW,
      transactionDateTime: moment().format('yyyy-mm-dd:hh:mm:ss'),
      currencyId: primaryCurrency.id,
      isSuccess: true,
      moreDetails: {
        reason: reason
      },
      comments: reason,
      primaryWalletId: primaryCurrencyWallet.id
    }

    const balanceUpdated = await PaymentTransactionModel.create(transactionObj, { transaction: sequelizeTransaction })

    // TODO check transaction already exist with same status

    await primaryCurrencyWallet.reload({ lock: { level: sequelizeTransaction.LOCK.UPDATE, of: WalletModel }, transaction: sequelizeTransaction })
    const balancePrimaryWallet = minus(+primaryCurrencyWallet.amount, +amount)
    await primaryCurrencyWallet.set({ amount: balancePrimaryWallet }).save({ transaction: sequelizeTransaction })

    // WalletEmitter.emitUserWalletBalance(primaryCurrencyWallet?.toJSON(), primaryCurrencyWallet.ownerId)

    return { newBalance: balanceUpdated.toJSON(), message: 'Balance Adjustment Done Sucessfully' }
  }
}
