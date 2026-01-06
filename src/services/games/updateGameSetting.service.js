import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    minBet: {
      type: 'object',
      patternProperties: {
        '^[A-Z]+$': { type: 'string' }
      },
      additionalProperties: false
    },
    maxBet: {
      type: 'object',
      patternProperties: {
        '^[A-Z]+$': { type: 'string' }
      },
      additionalProperties: false
    },
    maxProfit: {
      type: 'object',
      patternProperties: {
        '^[A-Z]+$': { type: 'string' }
      },
      additionalProperties: false
    },
    houseEdge: { type: 'number' },
    minOdds: { type: 'number' },
    tipHouseEdge: { type: 'number' },
    maxOdds: { type: 'number' },
    minAutoRate: { type: 'number' },
    maxNumberOfAutoBets: { type: 'number' }
  },
  additionalProperties: true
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
      minBet: this.args.minBet,
      maxBet: this.args.maxBet,
      maxProfit: this.args.maxProfit,
      houseEdge: this.args.houseEdge,
      minOdds: this.args.minOdds,
      maxOdds: this.args.maxOdds,
      minAutoRate: this.args.minAutoRate,
      maxNumberOfAutoBets: this.args.maxNumberOfAutoBets,
      tipHouseEdge: this.args.tipHouseEdge
    }

    const [affectedCount] = await GameSettingModel.update(gameObj, {
      where: { gameId: this.args.gameId },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (affectedCount === 0) {
      return this.addError(
        'RecordNotFoundErrorType',
        `Game setting not found for gameId: ${this.args.gameId}`
      )
    }

    const updatedGameSetting = await GameSettingModel.findOne({
      where: { gameId: this.args.gameId },
      transaction: sequelizeTransaction
    })

    return {
      gameSetting: updatedGameSetting,
      message: 'Game setting updated successfully'
    }
  }
}
