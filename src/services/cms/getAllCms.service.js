import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all cms details
 * @export
 * @class GetAllCmsService
 * @extends {ServiceBase}
 */
export default class GetAllCmsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Cms: CmsModel },
      sequelizeTransaction
    } = this.context

    try {
      const allCms = await CmsModel.findAndCountAll({
        limit: this.args.limit,
        offset: this.args.offset,
        order: [['createdAt', 'DESC']],
        transaction: sequelizeTransaction
      })

      return {
        count: allCms.count,
        rows: allCms.rows.map(cms => cms?.toJSON()) || []
      }
    } catch (error) {
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
