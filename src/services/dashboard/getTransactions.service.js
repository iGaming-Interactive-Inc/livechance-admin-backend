import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import moment from 'moment'
import _ from 'lodash'
import { plus } from 'number-precision'
import { USER_TYPES } from '../../libs/constants'
const schema = {
  type: 'object',
  properties: {
    currencyId: { type: 'string' },
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show transactions
 * @export
 * @class GetTransactionsService
 * @extends {ServiceBase}
 */
export default class GetTransactionsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        PaymentTransaction: PaymentTransactionModel,
        Wallet: WalletModel
      },
      sequelizeTransaction
    } = this.context

    const { currencyId, startDate, endDate } = this.args

    const whereCondition1 = {
      [Op.or]: [
        {
          transactionType: 'deposit'
        },
        {
          transactionType: 'withdraw'
        }
      ],
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {}),
      actioneeType: USER_TYPES.USER
    }

    const whereCondition2 = {
      currencyId
    }

    const filterTransactions = _.omitBy(whereCondition1, _.isNil)
    const filterWallets = _.omitBy(whereCondition2, _.isNil)

    const withdrawTransactions = await PaymentTransactionModel.findAll({
      where: filterTransactions,
      include: [
        {
          model: WalletModel,
          as: 'sourceWallet',
          required: true,
          where: filterWallets
        }
      ],
      transaction: sequelizeTransaction
    })
    const depositTransactions = await PaymentTransactionModel.findAll({
      where: filterTransactions,
      include: [
        {
          model: WalletModel,
          as: 'targetWallet',
          required: true,
          where: filterWallets
        }
      ],
      transaction: sequelizeTransaction
    })

    const totalWithdraw = withdrawTransactions.reduce((total, transaction) => plus(total, transaction.amount), 0)
    const totalDeposit = depositTransactions.reduce((total, transaction) => plus(total, transaction.amount), 0)

    return { totalWithdraw, totalDeposit }
  }
}
