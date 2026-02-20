import _ from 'lodash'
import { Op } from 'sequelize'
import moment from 'moment'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { TRANSACTION_STATUS } from '../../libs/constants'
// import { USER_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    status: { type: 'string' },
    currencyCode: { type: 'string' },
    transactionType: { type: 'string' },
    paymentMethod: { type: 'string' },
    sortingBy: { type: 'string', default: 'createdAt' },
    sortingOrder: { type: 'string', default: 'ASC' },
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' },
    transactionId: { type: 'string' },
    userName: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllPaymentTransactionService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        PaymentTransaction: PaymentTransactionModel,
        Currency: CurrencyModel,
        User: UserModel
      }
    } = this.context

    const { limit, offset, status, paymentMethod, currencyCode, userName, transactionType, sortingBy, sortingOrder, startDate, endDate, transactionId } = this.args

    const whereCondition1 = {
      ...(
        status && status.toLowerCase() === 'success'
          ? {
              status: {
                [Op.in]: [TRANSACTION_STATUS.COMPLETED, TRANSACTION_STATUS.SUCCESS, TRANSACTION_STATUS.PAID]
              }
            }
          : { status }
      ),
      // actioneeType: USER_TYPES.USER,
      paymentMethod,
      transactionType,
      ...((transactionId)
        ? { transactionId: { [Op.iLike]: `${transactionId}%` } }
        : {}),
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }
    const whereCondition2 = {
      code: currencyCode
    }
    const whereCondition3 = {
      userName: userName
        ? {
            [Op.iLike]: `%${userName}%`
          }
        : null
    }

    const filterTransactions = _.omitBy(whereCondition1, _.isNil)
    const filterCurrency = _.omitBy(whereCondition2, _.isNil)
    const filterUser = _.omitBy(whereCondition3, _.isNil)

    const allTransactions = await PaymentTransactionModel.findAndCountAll({
      where: filterTransactions,
      offset,
      limit,
      include: [
        {
          model: CurrencyModel,
          as: 'currency',
          attributes: ['name', 'code'],
          where: filterCurrency
        },
        // {
        //   model: WalletModel,
        //   as: 'sourceWallet',
        //   include: [{
        //     model: CurrencyModel,
        //     where: filterCurrency,
        //     attributes: ['name', 'code'],
        //     as: 'currency'
        //   }]
        // },
        // {
        //   model: WalletModel,
        //   as: 'targetWallet',
        //   include: [{
        //     model: CurrencyModel,
        //     where: filterCurrency,
        //     attributes: ['name', 'code'],
        //     as: 'currency'
        //   }]
        // },
        // {
        //   model: WalletModel,
        //   as: 'primaryWallet',
        //   include: [{
        //     model: CurrencyModel,
        //     attributes: ['name', 'code'],
        //     as: 'currency'
        //   }]
        // },
        {
          model: UserModel,
          attributes: ['firstName', 'lastName', 'userName'],
          where: filterUser
        }
      ],
      order: [
        [sortingBy || 'createdAt', sortingOrder || 'DESC']
      ]
    })

    return {
      count: allTransactions.count,
      rows: allTransactions.rows.map(transaction => transaction?.toJSON()) || []
    }
  }
}
