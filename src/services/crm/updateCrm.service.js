import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    category: { type: 'string' },
    subject: { type: 'string' },
    content: { type: 'string' },
    scheduledAt: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to update crm
 * @class UpdateCrmService
 * @extends {ServiceBase}
 */
export default class UpdateCrmService extends ServiceBase {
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

    const crm = await CrmTemplateModel.findOne({
      where: { id: this.args.id },
      transaction: sequelizeTransaction
    })

    if (!crm) {
      return this.addError('CrmNotExistsErrorType', `Id ${this.args.id}`)
    }

    try {
      await CrmTemplateModel.update(
        crmObj,
        {
          where: { id: this.args.id },
          individualHooks: true,
          transaction: sequelizeTransaction
        }
      )

      return {
        message: 'crm updated sucessfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'SomethingWentWrong')
    }
  }
}
