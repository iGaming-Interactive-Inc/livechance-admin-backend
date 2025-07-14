import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    country: { type: 'array' }
  },
  required: ['id', 'country']
}

const constraints = ajv.compile(schema)
export default class UpdateProviderCountryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { GameProvider: GameProviderModel },
      sequelizeTransaction
    } = this.context

    const user = await GameProviderModel.update(this.args, {
      where: { id: this.args.id },
      transaction: sequelizeTransaction
    })

    const {
      id,
      name,
      country
    } = user

    if (!user) {
      return this.addError(
        'UserNotExistsErrorType',
        `userId: ${this.args.id}`
      )
    }
    return {
      id,
      country,
      name,
      message: 'GameProvider country updated'
    }
  }
}
