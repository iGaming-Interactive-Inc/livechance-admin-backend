import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    slug: { type: 'string' },
    content: { type: 'string' }
  },
  required: ['title', 'slug', 'content']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to create new cms
 * @class CreateCmsService
 * @extends {ServiceBase}
 */
export default class CreateCmsService extends ServiceBase {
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

    try {
      const newCms = await CmsModel.create(cmsObj, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'cms created sucessfully',
        cms: newCms.toJSON()
      }
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'SomethingWentWrong')
    }
  }
}
