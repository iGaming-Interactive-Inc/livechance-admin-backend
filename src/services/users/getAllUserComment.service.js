import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllCommentsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { UserComment: UserCommentModel }
    } = this.context
    const { userId } = this.args
    console.log(this.args, 'this args')

    try {
      const comments = await UserCommentModel.findAll({
        where: { userId: userId },
        order: [['createdAt', 'DESC']]
      })

      return {
        comments: comments.map(comment => comment?.toJSON()) || []
      }
    } catch (error) {
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }
  }
}
