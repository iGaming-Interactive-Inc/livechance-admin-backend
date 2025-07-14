import _ from 'lodash'
import moment from 'moment'
import { Op } from 'sequelize'
import { plus } from 'number-precision'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { BONUS_STATUS, BONUS_TYPES, TRANSACTION_STATUS, TRANSACTION_TYPES } from '../../libs/constants'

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
 * @class  GetFinancialReportService
 * @extends {ServiceBase}
 */
export default class GetFinancialReportService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        PaymentTransaction: PaymentTransactionModel,
        Transaction: TransactionModel,
        CasinoTransaction: CasinoTransactionModel,
        SportBettingTransaction: SportBettingTransactionModel,
        UserBonus: UserBonusModel
      },
      sequelizeTransaction
    } = this.context

    const { startDate, endDate } = this.args

    const whereCondition = {
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }

    const filterTransaction = _.omitBy(whereCondition, _.isNil)

    const totalRecharge = await PaymentTransactionModel.sum('amount', {
      where: {
        ...filterTransaction,
        transactionType: TRANSACTION_TYPES.DEPOSIT,
        status: TRANSACTION_STATUS.SUCCESS,
        isSuccess: true
      },
      transaction: sequelizeTransaction
    })

    const totalWithdraw = await PaymentTransactionModel.sum('amount', {
      where: {
        ...filterTransaction,
        transactionType: TRANSACTION_TYPES.WITHDRAW,
        status: TRANSACTION_STATUS.SUCCESS,
        isSuccess: true
      },
      transaction: sequelizeTransaction
    })

    const totalCashback = (await UserBonusModel.sum('bonus_amount', {
      where: {
        status: BONUS_STATUS.CLAIMED,
        bonusType: BONUS_TYPES.CASHBACK
      },
      transaction: sequelizeTransaction
    })) || 0

    const otherBonuses = (await UserBonusModel.sum('bonus_amount', {
      where: {
        status: BONUS_STATUS.CLAIMED,
        bonusType: BONUS_TYPES.OTHER
      },
      transaction: sequelizeTransaction
    })) || 0

    const depositBonus = (await UserBonusModel.sum('bonus_amount', {
      where: {
        status: BONUS_STATUS.CLAIMED,
        bonusType: BONUS_TYPES.DEPOSIT
      },
      transaction: sequelizeTransaction
    })) || 0

    const registrationBonus = (await UserBonusModel.sum('bonus_amount', {
      where: {
        status: BONUS_STATUS.CLAIMED,
        bonusType: BONUS_TYPES.REGISTRATION
      },
      transaction: sequelizeTransaction
    })) || 0

    const totalReward = plus(registrationBonus, depositBonus, totalCashback, otherBonuses)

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

    const totalSportBookBet = await SportBettingTransactionModel.sum('amount', {
      where: {
        actionType: TRANSACTION_TYPES.BET
      },
      transaction: sequelizeTransaction
    }) || 0

    const totalBets = plus(totalCasinoBet, totalCustomBet, totalSportBookBet)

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

    const totalSportBookWin = await SportBettingTransactionModel.sum('amount', {
      where: {
        actionType: TRANSACTION_TYPES.WIN
      },
      transaction: sequelizeTransaction
    }) || 0

    const totalPayouts = plus(totalCasinoWin, totalCustomWin, totalSportBookWin)

    const todayStart = moment().startOf('day')
    const todayEnd = moment().endOf('day')

    // Count today's deposits
    const todayDepositsCount = await PaymentTransactionModel.count({
      where: {
        createdAt: {
          [Op.between]: [todayStart, todayEnd]
        },
        transactionType: TRANSACTION_TYPES.DEPOSIT
      },
      transaction: sequelizeTransaction
    })

    const todayWithdrawalsCount = await PaymentTransactionModel.count({
      where: {
        createdAt: {
          [Op.between]: [todayStart, todayEnd]
        },
        transactionType: TRANSACTION_TYPES.WITHDRAW
      },
      transaction: sequelizeTransaction
    })

    // const totalBets = await TransactionModel.sum('amount', {
    //   where: {
    //     transactionType: TRANSACTION_TYPES.BET,
    //     createdAt: {
    //       [Op.between]: [todayStart, todayEnd]
    //     }
    //   }
    // })

    // const totalPayouts = await TransactionModel.sum('amount', {
    //   where: {
    //     transactionType: TRANSACTION_TYPES.WIN,
    //     createdAt: {
    //       [Op.between]: [todayStart, todayEnd]
    //     }
    //   }
    // })

    const ggr = totalBets - totalPayouts
    return { totalRecharge, totalWithdraw, totalReward, todayDepositsCount, todayWithdrawalsCount, ggr }
  }
}
