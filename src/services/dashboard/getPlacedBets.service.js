import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import moment from 'moment'
import _ from 'lodash'
import { USER_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    currencyId: { type: 'string' },
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' },
    userType: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show bets placed by user
 * @export
 * @class GetPlacedBetsService
 * @extends {ServiceBase}
 */
export default class GetPlacedBetsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        CrashGameBet: CrashGameBetModel,
        User: UserModel
      },
      sequelizeTransaction
    } = this.context

    const { currencyId, startDate, endDate, userType } = this.args

    const whereCondition1 = {
      currencyId,
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }
    const whereCondition2 = {
      userType: userType || USER_TYPES.USER
    }

    const filterCrashGameBet = _.omitBy(whereCondition1, _.isNil)
    const filterUser = _.omitBy(whereCondition2, _.isNil)

    const placedBets = await CrashGameBetModel.findAll({
      where: filterCrashGameBet,
      include: [
        {
          model: UserModel,
          where: filterUser,
          required: true,
          as: 'user'
        }
      ],
      transaction: sequelizeTransaction
    })

    let totalBetPlaced = 0
    let totalWinAmount = 0

    placedBets.forEach(placeBet => {
      totalBetPlaced += placeBet.betAmount
      totalWinAmount += placeBet.winningAmount
    })

    return {
      totalBetPlaced,
      totalWinAmount
    }
  }
}
