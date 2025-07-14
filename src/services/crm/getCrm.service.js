import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    crmId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show crm details
 * @export
 * @class GetCrmDetailsService
 * @extends {ServiceBase}
 */
export default class GetCrmDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { CrmTemplate: CrmTemplateModel },
      sequelizeTransaction
    } = this.context

    const { crmId } = this.args

    const crm = await CrmTemplateModel.findOne({
      where: {
        id: crmId
      },
      transaction: sequelizeTransaction
    })
    return { crm: crm.toJSON() }
  }
}
