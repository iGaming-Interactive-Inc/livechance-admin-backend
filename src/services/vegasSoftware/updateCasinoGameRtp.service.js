import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    rtp: { type: 'number' }
  },
  required: ['gameId', 'rtp']
}

const constraints = ajv.compile(schema)

export default class UpdateCasinoGameRtpService extends ServiceBase {
  get constraints () { return constraints }

  async run () {
    const { dbModels: { CasinoGame } } = this.context
    const { gameId, rtp } = this.args

    // Validate RTP range
    const newRtp = Number(rtp)
    if (Number.isNaN(newRtp) || newRtp < 0 || newRtp > 100) {
      return this.addError('InvalidRtpError', 'rtp must be a number between 0 and 100')
    }

    const game = await CasinoGame.findByPk(gameId)
    if (!game) {
      return this.addError('GameNotFoundErrorType', `Casino game with ID: ${gameId} not found`)
    }

    const updated = await CasinoGame.update({
      rtp: newRtp
    }, {
      where: { id: gameId },
      individualHooks: true,
      transaction: this.context.sequelizeTransaction
    })

    if (!updated) {
      return this.addError('CasinoGameUpdateFailErrorType', `Failed to update RTP for gameId: ${gameId}`)
    }

    return {
      message: 'Casino game RTP updated successfully',
      gameId,
      rtp: newRtp
    }
  }
}
