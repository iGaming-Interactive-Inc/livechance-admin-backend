import _ from 'lodash'
import { Op } from 'sequelize'
import moment from 'moment'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    status: { type: 'string' },
    currencyCode: { type: 'string' },
    sortingBy: { type: 'string', default: 'createdAt' },
    sortingOrder: { type: 'string', default: 'ASC' },
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' },
    transactionId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetWithdrawRequestsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        WithdrawRequest: WithdrawRequestModel,
        Wallet: WalletModel,
        Currency: CurrencyModel,
        User: UserModel
      },
      sequelizeTransaction
    } = this.context

    const { limit, offset, status, currencyCode, sortingBy, startDate, endDate, sortingOrder, transactionId } = this.args

    const whereCondition1 = {
      status,
      ...((transactionId)
        ? { transactionId: { [Op.iLike]: `${transactionId}%` } }
        : {}),
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }

    const whereCondition2 = { code: currencyCode }

    const filterWithdrawRequest = _.omitBy(whereCondition1, _.isNil)
    const filterCurrency = _.omitBy(whereCondition2, _.isNil)

    const withdrawTransactions = await WithdrawRequestModel.findAndCountAll({
      where: filterWithdrawRequest,
      limit,
      offset,
      include: [{
        model: WalletModel,
        required: true,
        as: 'walletDetails',
        include: [{
          model: CurrencyModel,
          where: filterCurrency,
          required: true,
          attributes: ['name', 'code'],
          as: 'currency'
        }]
      }, {
        model: UserModel,
        required: true,
        attributes: ['userName', 'email'],
        as: 'user'
      }],
      order: [[sortingBy || 'createdAt', sortingOrder || 'DESC']],
      transaction: sequelizeTransaction
    })

    return {
      count: withdrawTransactions.count,
      rows: withdrawTransactions.rows.map(withdrawTransaction => withdrawTransaction?.toJSON()) || []
    }
  }
}
