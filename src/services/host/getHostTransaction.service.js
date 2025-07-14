import _ from 'lodash'
import { Op } from 'sequelize'
import moment from 'moment'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { TRANSACTION_TYPES, USER_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    status: { type: 'string' },
    transactionType: { type: 'string' },
    sortingBy: { type: 'string', default: 'createdAt' },
    sortingOrder: { type: 'string', default: 'ASC' },
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' },
    transactionId: { type: 'string' },
    actioneeId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllHostTransactionService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Transaction: TransactionModel
      }
    } = this.context

    const { limit, offset, status, transactionType, sortingBy, sortingOrder, startDate, endDate, transactionId, actioneeId } = this.args
    const whereCondition = {
      status,
      transactionType,
      ...((transactionId)
        ? { transactionId: { [Op.iLike]: `${transactionId}%` } }
        : {}),
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {}),
      actioneeId,
      [Op.or]: [
        { actioneeType: USER_TYPES.HOST },
        { comments: TRANSACTION_TYPES.CREDIT_USER_BET_ON_HOST_BOARD }
      ]
    }

    const filterTransactions = _.omitBy(whereCondition, _.isNil)

    const allTransactions = await TransactionModel.findAndCountAll({
      where: filterTransactions,
      offset,
      limit,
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
