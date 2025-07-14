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
 * Provides service to show all crm details
 * @export
 * @class GetAllCrmService
 * @extends {ServiceBase}
 */
export default class GetAllCrmService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { CrmTemplate: CrmTemplateModel },
      sequelizeTransaction
    } = this.context

    try {
      const crms = await CrmTemplateModel.findAndCountAll({
        limit: this.args.limit,
        offset: this.args.offset,
        order: [['id', 'ASC']],
        transaction: sequelizeTransaction
      })

      return {
        count: crms.count,
        rows: crms.rows.map(crm => crm?.toJSON()) || []
      }
    } catch (error) {
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
