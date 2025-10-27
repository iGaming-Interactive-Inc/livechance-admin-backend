import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    enabled: { type: 'boolean' },
    id: { type: 'string' }
  },
  required: ['enabled', 'id']
}
const constraints = ajv.compile(schema)

export default class UpdateWonderGirlStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { WonderGirl: WonderGirlModel },
      sequelizeTransaction
    } = this.context
    const { enabled, id } = this.args

    const wonderGirl = await WonderGirlModel.update(
      { enabled },
      {
        where: { id },
        transaction: sequelizeTransaction
      }
    )

    if (!wonderGirl) {
      return this.addError('WonderGirlNotExistsErrorType')
    }

    return { message: 'Wonder Girls Status Updated Successfully' }
  }
}
