import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    wonderGirlId: { type: 'string' }
  },
  required: ['wonderGirlId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the deleting wonder girl image
 * @export
 * @class DeleteWonderGirlService
 * @extends {ServiceBase}
 */
export default class DeleteWonderGirlService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        WonderGirl: WonderGirlModel
      },
      sequelizeTransaction
    } = this.context

    const { wonderGirlId } = this.args

    const wonderGirl = await WonderGirlModel.findOne({
      where: { id: wonderGirlId },
      transaction: sequelizeTransaction
    })

    if (!wonderGirl) {
      return this.addError('WonderGirlNotExistsErrorType')
    }

    await WonderGirlModel.destroy({
      where: { id: wonderGirlId },
      paranoid: true,
      transaction: sequelizeTransaction
    })

    return {
      message: 'Wonder girls Deleted Successfully'
    }
  }
}
