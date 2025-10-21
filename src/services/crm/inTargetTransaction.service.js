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
  get constraints () {
    return constraints
  }

  async run () {
    const { from, to } = this.args

    const {
      dbModels: {
        PaymentTransaction: PaymentTransactionModel,
        Wallet: WalletModel,
        Currency: CurrencyModel
      }
    } = this.context

    try {
      const transaction = await PaymentTransactionModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          }
        },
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
            include: [
              {
                model: CurrencyModel,
                as: 'currency',
                attributes: ['code']
              }
            ]
          },
          {
            model: WalletModel,
            as: 'targetWallet',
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
        // logging: console.log
      })

      const modifiedtransactions = transaction.map(transaction => {
        const transactionPlain = transaction.get({ plain: true })
        const {
          createdAt,
          updatedAt,
          transactionId,
          // id,
          transactionType,
          actioneeId,
          amount,
          primaryWalletId,
          paymentMethod,
          sourceWallet,
          targetWallet,
          ...rest
        } = transactionPlain
        const currencyCode = sourceWallet?.currency?.code || targetWallet?.currency?.code || 'UNKNOWN'

        return {
          ...rest,
          id: transactionId,
          player_id: actioneeId,
          dir: transactionType,
          currency: currencyCode,
          amount: amount,
          created_at: createdAt, // Rename createdAt to created_at
          updated_at: updatedAt
          // type: 'Real'
        }
      })
      if (modifiedtransactions.length === 0) {
      return { message: 'No data found for the given date range.' }
      }
      return modifiedtransactions
    } catch (error) {
      console.error('Error fetching transactions:', error)
      this.addError('InternalServerErrorType')
    }
  }
}
