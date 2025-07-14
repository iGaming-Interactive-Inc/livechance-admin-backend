import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    category: { type: 'string' },
    subject: { type: 'string' },
    content: { type: 'string' },
    scheduledAt: { type: 'string' }
  },
  required: ['category', 'subject', 'content']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new crm
 * @class CreateCrmService
 * @extends {ServiceBase}
 */
export default class CreateCrmService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { CrmTemplate: CrmTemplateModel },
      sequelizeTransaction
    } = this.context

    const crmObj = {
      category: this.args.category,
      subject: this.args.subject,
      content: this.args.content,
      scheduledAt: this.args.scheduledAt
    }

    try {
      const newCrm = await CrmTemplateModel.create(crmObj, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'crm created sucessfully',
        crm: newCrm.toJSON()
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'SomethingWentWrong')
    }
  }
}
