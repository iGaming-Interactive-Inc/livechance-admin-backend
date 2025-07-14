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
 * Provides service to show wonder girl details
 * @export
 * @class GetWonderGirlDetailsService
 * @extends {ServiceBase}
 */
export default class GetWonderGirlDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { WonderGirl: WonderGirlModel },
      sequelizeTransaction
    } = this.context

    const { wonderGirlId } = this.args

    const wonderGirl = await WonderGirlModel.findOne({
      where: { id: wonderGirlId },
      transaction: sequelizeTransaction
    })
    return { wonderGirl: wonderGirl?.toJSON() }
  }
}
