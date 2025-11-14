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
      dbModels: {
        PaymentTransaction: PaymentTransactionModel,
        Transaction: TransactionModel,
        Wallet: WalletModel,
        Currency: CurrencyModel
      }
    } = this.context

    try {

      const dateFilter = (from && to)
        ? {
            created_at: {
              [Op.gte]: new Date(from),
              [Op.lt]: new Date(to)
            }
          }
        : {}

      const currencyFilter = {
        [Op.or]: [
          { id: 1 },
          { code: 'SC' }
        ]
      }

      const paymentTx = await PaymentTransactionModel.findAll({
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
            required: true,
            on: Sequelize.where(
              Sequelize.cast(
                Sequelize.col('PaymentTransaction.source_wallet_id'),
                'bigint'
              ),
              '=',
              Sequelize.col('sourceWallet.id')
            ),
            attributes: [['id', 'walletId']],
            include: [
              {
                model: CurrencyModel,
                as: 'currency',
                where: currencyFilter,
                attributes: ['code']
              }
            ]
          }
        ]
      })

      const formattedPaymentTx = paymentTx.map(tx => {
        const plain = tx.get({ plain: true })
        return {
          id: plain.transactionId,
          player_id: plain.actioneeId,
          dir: plain.transactionType,
          currency: plain?.sourceWallet?.currency?.code || 'UNKNOWN',
          amount: plain.amount,
          created_at: plain.createdAt,
          updated_at: plain.updatedAt
        }
      })

      const normalTx = await TransactionModel.findAll({
        where: dateFilter,
        attributes: [
          'transactionId',
          'transactionType',
          'actioneeId',
          'amount',
          'createdAt',
          'updatedAt',
          'sourceWalletId',
          'targetWalletId'
        ],
        include: [
          {
            model: WalletModel,
            as: 'sourceWallet',
            required: false,
            on: Sequelize.where(
              Sequelize.cast(
                Sequelize.col('Transaction.source_wallet_id'),
                'bigint'
              ),
              '=',
              Sequelize.col('sourceWallet.id')
            ),
            attributes: [['id', 'walletId']],
            include: [
              {
                model: CurrencyModel,
                as: 'currency',
                where: currencyFilter,
                attributes: ['code']
              }
            ]
          },
          {
            model: WalletModel,
            as: 'targetWallet',
            required: false,
            on: Sequelize.where(
              Sequelize.cast(
                Sequelize.col('Transaction.target_wallet_id'),
                'bigint'
              ),
              '=',
              Sequelize.col('targetWallet.id')
            ),
            attributes: [['id', 'walletId']],
            include: [
              {
                model: CurrencyModel,
                as: 'currency',
                where: currencyFilter,
                attributes: ['code']
              }
            ]
          }
        ]
      })

      const formattedNormalTx = normalTx.map(tx => {
        const plain = tx.get({ plain: true })

        const currency =
          plain?.sourceWallet?.currency?.code ||
          plain?.targetWallet?.currency?.code ||
          'UNKNOWN'

        return {
          id: plain.transactionId,
          player_id: plain.actioneeId,
          dir: plain.transactionType,
          currency: "USD",
          amount: plain.amount,
          created_at: plain.createdAt,
          updated_at: plain.updatedAt
        }
      })

      return [
        ...formattedPaymentTx,
        ...formattedNormalTx
      ]
    } catch (error) {
      console.error('Error fetching transactions:', error)
      return []
    }
  }
}
