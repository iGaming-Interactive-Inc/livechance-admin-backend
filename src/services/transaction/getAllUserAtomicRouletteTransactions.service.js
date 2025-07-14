import _ from 'lodash'
import { Op } from 'sequelize'
import moment from 'moment'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { USER_TYPES } from '../../libs/constants'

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
    transactionId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllUserAtomicRouletteTransactions extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Transaction: TransactionModel
      }
    } = this.context

    const { limit, offset, status, transactionType, sortingBy, sortingOrder, startDate, endDate, transactionId, userId } = this.args

    const whereCondition1 = {
      status,
      actioneeId: userId,
      actioneeType: USER_TYPES.USER,
      transactionType,
      ...((transactionId)
        ? { transactionId: { [Op.iLike]: `${transactionId}%` } }
        : {}),
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {}),
        
    }

    const filterTransactions = _.omitBy(whereCondition1, _.isNil)

    const allTransactions = await TransactionModel.findAndCountAll({
      where: filterTransactions,
      offset,
      limit,
      order: [
        [sortingBy || 'createdAt', sortingOrder || 'DESC']
      ]
    })
    
    console.log(allTransactions, 'allTransactions')
    return {
      count: allTransactions.count,
      rows: allTransactions.rows.map(transaction => transaction?.toJSON()) || []
    }
  }
}
