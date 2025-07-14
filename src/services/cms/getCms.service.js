import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    cmsId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show cms details
 * @export
 * @class GetCmsDetailsService
 * @extends {ServiceBase}
 */
export default class GetCmsDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Cms: CmsModel },
      sequelizeTransaction
    } = this.context

    const { cmsId } = this.args

    const cms = await CmsModel.findOne({
      where: { id: cmsId },
      transaction: sequelizeTransaction
    })

    if (!cms) {
      return this.addError('CmsNotExistsErrorType', `cmsId ${cmsId}`)
    }

    return { cms: cms.toJSON() }
  }
}
