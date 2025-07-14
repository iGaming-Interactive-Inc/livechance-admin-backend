import _ from 'lodash'
import { Op } from 'sequelize'
import moment from 'moment'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { TRANSACTION_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    status: { type: 'string' },
    sortingBy: { type: 'string', default: 'createdAt' },
    sortingOrder: { type: 'string', default: 'ASC' },
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' },
    transactionId: { type: 'string' },
    hostId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllSettleHostTipTransactionService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        HostWalletTransaction: HostWalletTransactionModel
      }
    } = this.context

    const { limit, offset, status, sortingBy, sortingOrder, startDate, endDate, transactionId, hostId } = this.args
    const whereCondition = {
      status,
      transactionType: TRANSACTION_TYPES.SETTLE_TIP_MONEY,
      ...((transactionId)
        ? { transactionId: { [Op.iLike]: `${transactionId}%` } }
        : {}),
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {}),
      hostId
    }

    const filterTransactions = _.omitBy(whereCondition, _.isNil)

    const allTransactions = await HostWalletTransactionModel.findAndCountAll({
      where: filterTransactions,
      offset,
      limit,
      // include: [
      // ],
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
