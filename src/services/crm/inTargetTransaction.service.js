import ajv from '../../libs/ajv'
import { Sequelize, Op } from 'sequelize'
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
            required: false,
            // 👇 This line forces a cast to bigint for proper comparison
            on: Sequelize.where(
              Sequelize.cast(Sequelize.col('PaymentTransaction.source_wallet_id'), 'bigint'),
              '=',
              Sequelize.col('sourceWallet.id')
            ),
            attributes: [['id', 'walletId']],
            include: [
              {
                model: CurrencyModel,
                as: 'currency',
                attributes: ['code']
              }
            ]
          }
        ]
      })
      console.log(transactions,"==========================transaction");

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
        // console.log(modifiedTransactions,"==========modified================");

        const currencyCode = sourceWallet?.currency?.code || targetWallet?.currency?.code || 'UNKNOWN'

        return {
          ...rest,
          id: transactionId,
          player_id: actioneeId,
          dir: transactionType,
          currency: "USD",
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
