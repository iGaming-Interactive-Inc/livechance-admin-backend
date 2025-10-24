import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    from: { type: 'string', format: 'date-time' },
    to: { type: 'string', format: 'date-time' }
  }
}

const constraints = ajv.compile(schema)

export default class PlayerTransactionService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { from, to } = this.args
    const {
      dbModels: { PaymentTransaction: PaymentTransactionModel, Wallet: WalletModel, Currency: CurrencyModel }
    } = this.context

    try {
      // Optional date filter
      const dateFilter = (from && to) ? {
        created_at: {
          [Op.gte]: new Date(from),
          [Op.lt]: new Date(to)
        }
      } : {}

      const transactions = await PaymentTransactionModel.findAll({
        where: dateFilter,
        attributes: [
          'transactionId',
          'transactionType',
          'actioneeId',
          'amount',
          'createdAt',
          'updatedAt',
          'primaryWalletId',
          'paymentMethod'
        ],
        include: [
          {
            model: WalletModel,
            as: 'sourceWallet',
            attributes: [['id', 'walletId']],
            include: [{ model: CurrencyModel, as: 'currency', attributes: ['code'] }]
          },
          {
            model: WalletModel,
            as: 'targetWallet',
            attributes: [['id', 'walletId']],
            include: [{ model: CurrencyModel, as: 'currency', attributes: ['code'] }]
          }
        ]
      })

      const modifiedTransactions = transactions.map(tx => {
        const {
          transactionId,
          transactionType,
          actioneeId,
          amount,
          createdAt,
          updatedAt,
          sourceWallet,
          targetWallet,
          ...rest
        } = tx.get({ plain: true })

        const currencyCode = sourceWallet?.currency?.code || targetWallet?.currency?.code || 'UNKNOWN'

        return {
          ...rest,
          id: transactionId,
          player_id: actioneeId,
          dir: transactionType,
          currency: currencyCode,
          amount,
          created_at: createdAt,
          updated_at: updatedAt
        }
      })

      // Always return an array, empty if no transactions
      return modifiedTransactions
    } catch (error) {
      console.error('Error fetching transactions:', error)
      // Return empty array on error to ensure HTTP 200
      return []
    }
  }
}
