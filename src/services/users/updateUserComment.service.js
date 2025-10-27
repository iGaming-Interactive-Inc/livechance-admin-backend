import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    commentId: { type: 'string' },
    commentStatus: { type: 'string' }
  },
  required: ['commentId', 'commentStatus']
}

const constraints = ajv.compile(schema)

export default class ChangeCommentStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { UserComment: UserCommentModel },
      sequelizeTransaction
    } = this.context
    const { commentId, commentStatus } = this.args

    const comment = await UserCommentModel.update(
      { status: commentStatus },
      {
        where: { id: commentId },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )

    return { comment, message: 'Comment Status Changed Successfully' }
  }
}
