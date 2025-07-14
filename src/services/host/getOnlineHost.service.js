import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    userId: { type: 'string' },
    userName: { type: 'string' },
    signInIp: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to get online hosts with active live streaming
 * @export
 * @class GetOnlineHostService
 * @extends {ServiceBase}
 */
export default class GetOnlineHostService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      limit = 10,
      offset = 0
    } = this.args

    const {
      dbModels: { Host: HostModel },
      sequelizeTransaction
    } = this.context

    try {
      // Construct query conditions
      const whereCondition = {
        isLiveStreamingActive: true
      }

      // Fetch online hosts
      const { count, rows } = await HostModel.findAndCountAll({
        where: whereCondition,
        attributes: ['id', 'userName', 'email', 'emailVerified', 'isLiveStreamingActive', 'createdAt', 'updatedAt'],
        limit: parseInt(limit, 10),
        offset: parseInt(offset, 10),
        transaction: sequelizeTransaction
      })

      return { count, rows }
    } catch (error) {
      this.addError('DatabaseError', error.message)
    }
  }
}
