/**
 * Get All Casino Game Transactions Service
 *
 * Purpose:
 * - Retrieve paginated casino transactions with filters on date range,
 *   currency, status, transaction type/id, actionee, and user name.
 * - Include associated game, user, and currency details for context.
 *
 * Inputs:
 * - `limit`, `offset`, `status`, `currencyCode`, `transactionType`, `transactionId`,
 *   `sortingBy`, `sortingOrder`, `startDate`, `endDate`, `actioneeId`, `userName`.
 *
 * Outputs:
 * - `{ count, rows }` with transactions serialized to JSON.
 */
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
    transactionType: { type: 'string' },
    transactionId: { type: 'string' },
    sortingBy: { type: 'string', default: 'createdAt' },
    sortingOrder: { type: 'string', default: 'ASC' },
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' },
    actioneeId: { type: 'string' },
    userName: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllCasinoGameTransaction extends ServiceBase {
  /**
   * AJV constraints for validating incoming arguments.
   */
  get constraints () {
    return constraints
  }

  /**
   * Execute transaction query with dynamic filters and associations.
   * Applies date range with day boundaries and case-insensitive userName match.
   * @returns {object} `{ count, rows }` of transactions.
   */
  async run () {
    const {
      dbModels: {
        CasinoTransaction: CasinoTransactionModel,
        CasinoGame: CasinoGameModel,
        Wallet: WalletModel,
        Currency: CurrencyModel,
        User: UserModel
      },
      sequelizeTransaction
    } = this.context

    const { limit, offset, status, currencyCode, transactionType, sortingBy, actioneeId, userName, sortingOrder, startDate, endDate, transactionId } = this.args

    // Main transaction filters: status, actionee, type, id, and optional date range
    const whereCondition1 = {
      status,
      actioneeId,
      transactionType,
      ...((transactionId)
        ? { transactionId }
        : {}),
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }
    // Currency association filter by currency code
    const whereCondition2 = {
      code: currencyCode
    }

    const filterTransactions = _.omitBy(whereCondition1, _.isNil)
    const filterCurrency = _.omitBy(whereCondition2, _.isNil)

    const allTransactions = await CasinoTransactionModel.findAndCountAll({
      where: filterTransactions,
      offset,
      limit,
      // Join game, user, and currency; userName supports case-insensitive partial match
      include: [
        { model: CasinoGameModel, attributes: ['gameName'], as: 'casinoGame' },
        {
          model: UserModel,
          where: {
            ...((userName)
              ? { userName: { [Op.iLike]: `%${userName}%` } }
              : {})
          },
          attributes: ['userName'],
          as: 'user'
        },
        {
          model: CurrencyModel,
          where: filterCurrency,
          attributes: ['name', 'code'],
          as: 'currency'
        }]
    }, {
      model: WalletModel,
      as: 'targetWallet',
      include: [{
        model: CurrencyModel,
        where: filterCurrency,
        attributes: ['name', 'code'],
        as: 'currency'
      }],
      // Ordering on provided column with fallback to createdAt; DESC by default
      order: [
        [sortingBy || 'createdAt', sortingOrder || 'DESC']
      ],
      transaction: sequelizeTransaction
    })

    return {
      count: allTransactions.count,
      rows: allTransactions.rows.map(transaction => transaction?.toJSON()) || []
    }
  }
}
