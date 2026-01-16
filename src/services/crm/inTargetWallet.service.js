import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    from: { type: 'string', format: 'date-time' },
    to: { type: 'string', format: 'date-time' }
  },
  additionalProperties: false // No extra params allowed
}

const constraints = ajv.compile(schema)

export default class WalletService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { from, to } = this.args

    const {
      dbModels: {
        Wallet: WalletModel,
        Currency: CurrencyModel
      }
    } = this.context

    try {
      // Validate input if provided
      if (!constraints(this.args)) {
        this.addError('InvalidInputError', 'Invalid input parameters')
        return { data: [], errors: ['Invalid input parameters'] }
      }

      // Optional date filter
      const dateFilter = (from && to)
        ? {
            createdAt: {
              [Op.gte]: new Date(from),
              [Op.lt]: new Date(to)
            }
          }
        : {}
      const currencyFilter = {
        [Op.or]: [
          { id: 1 }, // currency_id = 1
          { code: 'SC' } // currency.code = 'SC'
        ]
      }
      const wallets = await WalletModel.findAll({
        where: dateFilter,
        attributes: [
          'id',
          'walletId',
          'ownerId',
          'createdAt',
          'updatedAt',
          'amount'
        ],
        include: [
          {
            model: CurrencyModel,
            as: 'currency',
            where: currencyFilter,
            attributes: ['code']
          }
        ]
      })

      const modifiedWallets = wallets.map(wallet => {
        const walletPlain = wallet.get({ plain: true })
        const {
          createdAt,
          updatedAt,
          walletId,
          ownerId,
          amount,
          currency,
          ...rest
        } = walletPlain

        return {
          ...rest,
          id: walletId,
          player_id: ownerId,
          balance: amount,
          currency: 'USD',
          created_at: createdAt,
          updated_at: updatedAt,
          type: 'Real'
        }
      })

      return modifiedWallets
    } catch (error) {
      console.error('Error fetching wallets:', error)
      return []
    }
  }
}
