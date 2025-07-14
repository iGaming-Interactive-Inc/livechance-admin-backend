import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    minBet: {
      type: 'object',
      properties: {
        USD: { type: 'string' }
      }
    },
    maxBet: {
      type: 'object',
      properties: {
        USD: { type: 'string' }
      }
    },
    maxProfit: {
      type: 'object',
      properties: {
        USD: { type: 'string' }
      }
    },
    houseEdge: { type: 'number' },
    minOdds: { type: 'number' },
    tipHouseEdge: { type: 'number' },
    maxOdds: { type: 'number' },
    minAutoRate: { type: 'number' },
    maxNumberOfAutoBets: { type: 'number' }
  }
}

const constraints = ajv.compile(schema)

export default class UpdateGameSettingService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { GameSetting: GameSettingModel },
      sequelizeTransaction
    } = this.context

    const gameObj = {
      gameId: this.args.gameId,
      minBet: {
        USD: this.args.minBet.USD
      },
      maxBet: {
        USD: this.args.maxBet.USD
      },
      maxProfit: {
        USD: this.args.maxProfit.USD
      },
      houseEdge: this.args.houseEdge,
      minOdds: this.args.minOdds,
      maxOdds: this.args.maxOdds,
      minAutoRate: this.args.minAutoRate,
      maxNumberOfAutoBets: this.args.maxNumberOfAutoBets,
      tipHouseEdge: this.args.tipHouseEdge
    }
    const newGameSetting = await GameSettingModel.update(gameObj, {
      where: { gameId: gameObj.gameId },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!newGameSetting) {
      return this.addError(
        'SomethingWentWrongErrorType',
        `gameSettingId: ${this.args.id}`
      )
    }
    return {
      gameSetting: newGameSetting,
      message: 'Game setting updated successfully'
    }
  }
}
