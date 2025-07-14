import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    cmsId: { type: 'string' },
    title: { type: 'string' },
    slug: { type: 'string' },
    content: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to update cms
 * @class UpdateCmsService
 * @extends {ServiceBase}
 */
export default class UpdateCmsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Cms: CmsModel },
      sequelizeTransaction
    } = this.context

    const cmsObj = {
      title: this.args.title,
      slug: this.args.slug,
      content: this.args.content
    }

    const cmsId = this.args.cmsId

    const cms = await CmsModel.findOne({
      where: { id: cmsId },
      transaction: sequelizeTransaction
    })

    if (!cms) {
      return this.addError('CmsNotExistsErrorType', `cmsId ${cmsId}`)
    }

    try {
      await CmsModel.update(
        cmsObj,
        {
          where: { id: cmsId },
          individualHooks: true,
          transaction: sequelizeTransaction
        }
      )

      return {
        message: 'cms updated sucessfully'
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'SomethingWentWrong')
    }
  }
}
