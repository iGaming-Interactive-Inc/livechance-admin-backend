import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import moment from 'moment'
import _ from 'lodash'
import { TRANSACTION_STATUS, TRANSACTION_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to get registered user
 * @export
 * @class  GetRegisteredUserCountService
 * @extends {ServiceBase}
 */
export default class GetProfitAndLossReportService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        PaymentTransaction: PaymentTransactionModel,
        CasinoTransaction: CasinoTransactionModel,
        Transaction: TransactionModel
      },
      sequelizeTransaction
    } = this.context

    const { startDate, endDate } = this.args

    const whereCondition = {
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }

    const filterUser = _.omitBy(whereCondition, _.isNil)

    const totalDeposit = await PaymentTransactionModel.sum('amount', {
      where: {
        ...filterUser,
        transactionType: TRANSACTION_TYPES.DEPOSIT,
        status: TRANSACTION_STATUS.SUCCESS,
        isSuccess: true
      },
      transaction: sequelizeTransaction
    })

    const totalCasinoBet = await CasinoTransactionModel.sum('amount', {
      where: {
        transactionType: 'debit'
      }
    }) || 0

    const totalCustomBet = await TransactionModel.sum('amount', {
      where: {
        transactionType: TRANSACTION_TYPES.BET
      }
    }) || 0

    // const totalSportBookBet = await SportBettingTransactionModel.sum('amount', {
    //   where: {
    //     actionType: TRANSACTION_TYPES.BET
    //   },
    //   transaction: sequelizeTransaction
    // }) || 0

    // const totalBets = plus(totalCasinoBet, totalCustomBet, totalSportBookBet)

    const totalCasinoWin = await CasinoTransactionModel.sum('amount', {
      where: {
        transactionType: 'credit'
      }
    }) || 0

    const totalCustomWin = await TransactionModel.sum('amount', {
      where: {
        transactionType: TRANSACTION_TYPES.WIN
      }
    }) || 0

    // const totalSportBookWin = await SportBettingTransactionModel.sum('amount', {
    //   where: {
    //     actionType: TRANSACTION_TYPES.WIN
    //   },
    //   transaction: sequelizeTransaction
    // }) || 0

    // const totalPayouts = plus(totalCasinoWin, totalCustomWin, totalSportBookWin)

    const totalCasinoProfit = totalCasinoBet - totalCasinoWin
    const totalCustomGameProfit = totalCustomBet - totalCustomWin
    const totalProfit = totalCasinoProfit + totalCustomGameProfit
    const revenueRechargeRatio = totalProfit / totalDeposit

    return { totalCustomGameProfit, totalProfit, revenueRechargeRatio }
  }
}
