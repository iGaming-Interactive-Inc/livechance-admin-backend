import _ from 'lodash'
import { Op } from 'sequelize'
import moment from 'moment'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    status: { type: 'string' },
    currencyCode: { type: 'string' },
    transactionType: { type: 'string' },
    sortingBy: { type: 'string' },
    sortingOrder: { type: 'string' },
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' }
  }
}

const constraints = ajv.compile(schema)

export default class DownloadTransactionsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Transaction: TransactionModel,
        Wallet: WalletModel,
        Currency: CurrencyModel
      },
      sequelizeTransaction
    } = this.context

    const { status, currencyCode, transactionType, sortingBy, sortingOrder, startDate, endDate } = this.args

    const whereCondition1 = {
      status,
      transactionType,
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }
    const whereCondition2 = {
      code: currencyCode
    }

    const filterTransactions = _.omitBy(whereCondition1, _.isNil)
    const filterCurrency = _.omitBy(whereCondition2, _.isNil)

    const downloadTransactions = await TransactionModel.findAll({
      where: filterTransactions,
      include: [{
        model: WalletModel,
        required: true,
        as: 'sourceWallet',
        include: [{
          model: CurrencyModel,
          where: filterCurrency,
          required: true,
          attributes: ['name', 'code'],
          as: 'currency'
        }]
      }],
      order: [
        [sortingBy || 'createdAt', sortingOrder || 'DESC']
      ],
      transaction: sequelizeTransaction
    })

    return {
      transactions: downloadTransactions.map(transaction => transaction?.toJSON()) || []
    }
  }
}
