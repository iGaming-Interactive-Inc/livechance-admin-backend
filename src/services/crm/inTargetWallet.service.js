import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    from: { type: 'string', format: 'date-time' },
    to: { type: 'string', format: 'date-time' }
  },
  required: ['from', 'to'],
  additionalProperties: false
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
      if (!constraints(this.args)) {
        this.addError('InvalidInputError', 'Invalid input parameters')
        return
      }

      const wallets = await WalletModel.findAll({
        where: {
          createdAt: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          }
        },
        attributes: [
          'id',
          'walletId',
          'ownerId',
          'createdAt',
          'updatedAt',
          'amount'
          // 'currencyId'
        ],
        include: [
          {
            model: CurrencyModel,
            as: 'currency',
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
          id: walletId, // Rename walletId to id
          // Rename updatedAt to updated_at
          player_id: ownerId, // Rename ownerId to player_id
          balance: amount,
          currency: currency.code,
          created_at: createdAt, // Rename createdAt to created_at
          updated_at: updatedAt,
          type: 'Real'
        }
      })
      if (modifiedWallets.length === 0) {
      return { message: 'No data found for the given date range.' }
      }
      // return { data: { modifiedWallets, message: 'success' }, errors: [] };
      return modifiedWallets
    } catch (error) {
      console.error('Error fetching wallets:', error)
      this.addError('InternalServerErrorType', error.message)
      return { data: null, errors: [error.message] }
    }
  }
}
