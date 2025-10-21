import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    from: { type: 'string', format: 'date-time' },
    to: { type: 'string', format: 'date-time' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all crm details
 * @export
 * @class InTargetPlayerRegistration
 * @extends {ServiceBase}
 */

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
        Currency: CurrencyModel,
        Game: GamesModel,
        CasinoGame: CasinoGameModel

      }
    } = this.context

    try {
      // let providerCurrency
      // let amount
      // let winCount
      const casinoTransactions = await CasinoTransactionModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          },
          actionType: 'WIN'
        },
        // attributes: ['gameId', 'actioneeId', 'provider_extract_data', 'winningAmount', 'sessionId', 'createdAt', 'updatedAt', 'result'],
        attributes: ['gameId', 'actioneeId', 'providerExtraData', 'amount', 'roundId', 'actionType', 'createdAt', 'updatedAt'],

        include: [
          {
            model: CurrencyModel,
            as: 'currency',
            attributes: ['code']
          },
          {
            model: CasinoGameModel,
            as: 'casinoGame',
            attributes: ['gameName']
          }
        ]
      })

      const blackjackGames = await BlackJackGameBetModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          }
        },
        attributes: ['gameId', 'userId', 'betAmount', 'winningAmount', 'sessionId', 'createdAt', 'updatedAt', 'result'],
        include: [
          {
            model: CurrencyModel,
            as: 'currency',
            attributes: ['code']
          },
          {
            model: GamesModel,
            as: 'game',
            attributes: ['name']
          }
        ]
      })

      const crashGame = await CrashGameBetModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          }
        },
        attributes: ['gameId', 'userId', 'betAmount', 'winningAmount', 'sessionId', 'createdAt', 'updatedAt', 'result'],
        include: [
          {
            model: CurrencyModel,
            as: 'currency',
            attributes: ['code']
          },
          {
            model: GamesModel,
            as: 'game',
            attributes: ['name']
          }
        ]
      })

      const diceGames = await DiceGameBetModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          }
        },
        attributes: ['gameId', 'userId', 'betAmount', 'winningAmount', 'sessionId', 'createdAt', 'updatedAt', 'result'],
        include: [
          {
            model: CurrencyModel,
            as: 'currency',
            attributes: ['code']
          },
          {
            model: GamesModel,
            as: 'game',
            attributes: ['name']
          }
        ]
      })

      const rouletteGame = await RouletteGameBetModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          }
        },
        attributes: ['gameId', 'userId', 'betAmount', 'winningAmount', 'sessionId', 'createdAt', 'updatedAt', 'result'],
        include: [
          {
            model: CurrencyModel,
            as: 'currency',
            attributes: ['code']
          },
          {
            model: GamesModel,
            as: 'game',
            attributes: ['name']
          }
        ]
      })

      const casinoBetTransactions = await CasinoTransactionModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          },
          actionType: 'BET'
        }

      })

      casinoTransactions.map(game => ({
        game_code: game.gameId,
        player_id: game.actioneeId,
        currency: game.providerExtraData.currency,
        game_name: game.casinoGame.gameName,
        win_count: (game.actionType === 'WIN' && game.amount === 0) ? 0 : 1,
        bet_count: 1,
        win_amount: game.amount,
        session_id: game.roundId,
        created_at: game.createdAt,
        updated_at: game.updatedAt
      }))

      casinoBetTransactions.map(game => ({
        bet_amount: game.amount
      }))

      // Assuming casinoTransactions and casinoBetTransactions are already fetched
      // Initialize an empty array to store the combined mapped transactions
      const combinedMappedTransactions = []
      // Iterate over both arrays simultaneously (assuming they are of the same length)
      for (let i = 0; i < casinoTransactions.length; i++) {
        const winTransaction = casinoTransactions[i]
        const betTransaction = casinoBetTransactions[i]

        const combinedTransaction = {
          game_code: winTransaction.gameId,
          player_id: winTransaction.actioneeId,
          currency: winTransaction.providerExtraData.currency,
          game_name: winTransaction.casinoGame.gameName,
          bet_amount: betTransaction ? betTransaction.amount : null,
          win_count: (winTransaction.actionType === 'WIN' && winTransaction.amount === 0) ? 0 : 1,
          bet_count: 1,
          win_amount: winTransaction.amount,
          session_id: winTransaction.roundId,
          created_at: winTransaction.createdAt,
          updated_at: winTransaction.updatedAt
        }
        combinedMappedTransactions.push(combinedTransaction)
      }

      const mappedBlackjackGames = blackjackGames.map(game => ({
        game_code: game.gameId,
        player_id: game.userId,
        currency: game.currency.code,
        game_name: game.game.name,
        bet_amount: game.betAmount,
        win_count: game.result === 'won' ? '1' : '0',
        bet_count: 1,
        win_amount: game.winningAmount,
        session_id: game.sessionId,
        created_at: game.createdAt,
        updated_at: game.updatedAt,
        result: game.result
      }))

      const mappedCrashGame = crashGame.map(game => ({
        game_code: game.gameId,
        player_id: game.userId,
        currency: game.currency.code,
        game_name: game.game.name,
        bet_amount: game.betAmount,
        win_count: game.result === 'won' ? '1' : '0',
        bet_count: 1,
        win_amount: game.winningAmount,
        session_id: game.sessionId,
        created_at: game.createdAt,
        updated_at: game.updatedAt,
        result: game.result
      }))

      const mappedDiceGames = diceGames.map(game => ({
        game_code: game.gameId,
        player_id: game.userId,
        currency: game.currency.code,
        game_name: game.game.name,
        bet_amount: game.betAmount,
        win_count: game.result === 'won' ? '1' : '0',
        bet_count: 1,
        win_amount: game.winningAmount,
        session_id: game.sessionId,
        created_at: game.createdAt,
        updated_at: game.updatedAt,
        result: game.result
      }))

      const mappedRouletteGame = rouletteGame.map(game => ({
        game_code: game.gameId,
        player_id: game.userId,
        currency: game.currency.code,
        game_name: game.game.name,
        bet_amount: game.betAmount,
        win_count: game.result === 'won' ? '1' : '0',
        bet_count: 1,
        win_amount: game.winningAmount,
        session_id: game.sessionId,
        created_at: game.createdAt,
        updated_at: game.updatedAt,
        result: game.result
      }))

      const combinedData = [
        ...combinedMappedTransactions,
        ...mappedBlackjackGames,
        ...mappedCrashGame,
        ...mappedDiceGames,
        ...mappedRouletteGame
      ]
        if (combinedData.length === 0) {
      return { message: 'No data found for the given date range.' }
      }
      return combinedData
    } catch (error) {
      this.addError('InternalServerErrorType')
    }
  }
}
