import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    from: { type: 'string', format: 'date-time' },
    to: { type: 'string', format: 'date-time' }
  },
  additionalProperties: false
}

const constraints = ajv.compile(schema)

export default class CasinoGameActivityService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { from, to } = this.args

    const {
      dbModels: {
        CasinoTransaction: CasinoTransactionModel,
        BlackJackGameBet: BlackJackGameBetModel,
        CrashGameBet: CrashGameBetModel,
        DiceGameBet: DiceGameBetModel,
        RouletteGameBet: RouletteGameBetModel,
        AtomicRouletteBet: AtomicRouletteBetModel,
        Currency: CurrencyModel,
        Game: GamesModel,
        CasinoGame: CasinoGameModel
      }
    } = this.context

    try {
      const dateFilter = (from && to)
        ? {
            created_at: {
              [Op.gte]: new Date(from),
              [Op.lt]: new Date(to)
            }
          }
        : {}

      const currencyFilter = {
        [Op.or]: [
          { id: 1 },
          { code: 'SC' }
        ]
      }

      const casinoTransactions = await CasinoTransactionModel.findAll({
        where: { ...dateFilter, actionType: 'WIN' },
        attributes: [
          'gameId',
          'actioneeId',
          'providerExtraData',
          'amount',
          'roundId',
          'actionType',
          'createdAt',
          'updatedAt'
        ],
        include: [
          {
            model: CurrencyModel,
            as: 'currency',
            attributes: ['code'],
            where: currencyFilter
          },
          {
            model: CasinoGameModel,
            as: 'casinoGame',
            attributes: ['gameName']
          }
        ]
      })

      const casinoBetTransactions = await CasinoTransactionModel.findAll({
        where: { ...dateFilter, actionType: 'BET' },
        attributes: ['amount']
      })

      const combinedMappedTransactions = casinoTransactions.map((winTransaction, i) => {
        const betTransaction = casinoBetTransactions[i]
        return {
          game_code: winTransaction.gameId,
          player_id: winTransaction.actioneeId,
          currency: winTransaction.providerExtraData?.currency || winTransaction.currency?.code || 'UNKNOWN',
          game_name: winTransaction.casinoGame?.gameName || null,
          bet_amount: betTransaction?.amount || null,
          win_count: (winTransaction.actionType === 'WIN' && winTransaction.amount === 0) ? 0 : 1,
          bet_count: 1,
          win_amount: winTransaction.amount,
          session_id: winTransaction.roundId,
          created_at: winTransaction.createdAt,
          updated_at: winTransaction.updatedAt
        }
      })

      const mapGameBets = (bets, userIdField = 'userId') =>
        bets.map(game => ({
          game_code: game.gameId,
          player_id: game[userIdField],
          currency: game.currency?.code || 'UNKNOWN',
          game_name: game.game?.name || null,
          bet_amount: game.betAmount,
          win_count: game.result === 'won' ? 1 : 0,
          bet_count: 1,
          win_amount: game.winningAmount,
          session_id: game.sessionId,
          created_at: game.createdAt,
          updated_at: game.updatedAt
        }))

      const mappedBlackjackGames = mapGameBets(
        await BlackJackGameBetModel.findAll({
          where: dateFilter,
          include: [
            {
              model: CurrencyModel,
              as: 'currency',
              attributes: ['code'],
              where: currencyFilter
            },
            { model: GamesModel, as: 'game', attributes: ['name'] }
          ]
        })
      )

      const mappedCrashGame = mapGameBets(
        await CrashGameBetModel.findAll({
          where: dateFilter,
          include: [
            {
              model: CurrencyModel,
              as: 'currency',
              attributes: ['code'],
              where: currencyFilter
            },
            { model: GamesModel, as: 'game', attributes: ['name'] }
          ]
        })
      )

      const mappedDiceGames = mapGameBets(
        await DiceGameBetModel.findAll({
          where: dateFilter,
          include: [
            {
              model: CurrencyModel,
              as: 'currency',
              attributes: ['code'],
              where: currencyFilter
            },
            { model: GamesModel, as: 'game', attributes: ['name'] }
          ]
        })
      )

      const mappedRouletteGame = mapGameBets(
        await RouletteGameBetModel.findAll({
          where: dateFilter,
          include: [
            {
              model: CurrencyModel,
              as: 'currency',
              attributes: ['code'],
              where: currencyFilter
            },
            { model: GamesModel, as: 'game', attributes: ['name'] }
          ]
        })
      )

      const mappedAtomicRouletteGame = mapGameBets(
        await AtomicRouletteBetModel.findAll({
          where: dateFilter,
          include: [
            {
              model: CurrencyModel,
              as: 'currency',
              attributes: ['code'],
              where: currencyFilter
            },
            { model: GamesModel, as: 'game', attributes: ['name'] }
          ]
        })
      )

      const combinedData = [
        ...combinedMappedTransactions,
        ...mappedBlackjackGames,
        ...mappedCrashGame,
        ...mappedDiceGames,
        ...mappedRouletteGame,
        ...mappedAtomicRouletteGame
      ]
      const finalData = combinedData.map(t => ({
        ...t,
        currency: 'USD'
      }))

      return finalData
    } catch (error) {
      console.error('Error fetching casino game activity:', error)
      return []
    }
  }
}
