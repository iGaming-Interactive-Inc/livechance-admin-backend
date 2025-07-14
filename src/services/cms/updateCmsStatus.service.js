import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    cmsStatus: { type: 'boolean' },
    cmsId: { type: 'string' }
  },
  required: ['cmsStatus', 'cmsId']
}

const constraints = ajv.compile(schema)

/**
 * Provides service for the updating cms status
 * @export
 * @class UpdateCmsStatusService
 * @extends {ServiceBase}
 */
export default class UpdateCmsStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Cms: CmsModel },
      sequelizeTransaction
    } = this.context

    const { cmsStatus, cmsId } = this.args

    const cms = await CmsModel.update({
      active: cmsStatus
    }, {
      where: { id: cmsId },
      individualHooks: true,
      transaction: sequelizeTransaction
    })

    if (!cms) {
      return this.addError('CmsNotExistsErrorType', `cmsId: ${cmsId}`)
    }

    return { message: 'cms status updated' }
  }
}
