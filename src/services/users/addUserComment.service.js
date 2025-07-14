import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    comments: { type: 'string' },
    commentType: { type: 'string' },
    userId: { type: 'string' }
  },
  required: ['userId', 'comments']
}

const constraints = ajv.compile(schema)

export default class AddUserCommentsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { UserComment: UserCommentModel, AdminUser: AdminUserModel },
      auth: { adminId },
      sequelizeTransaction
    } = this.context

    const { comments, userId, commentType } = this.args
    const adminUser = await AdminUserModel.findOne({
      where: { id: adminId },
      raw: true,
      transaction: sequelizeTransaction
    })

    const createComments = {
      userId,
      comments,
      commentType,
      commentedBy: adminUser.email,
      commentedById: adminUser.id,
      status: 'active'
    }
    const userComment = await UserCommentModel.create(createComments, { transaction: sequelizeTransaction })

    if (!userComment) {
      return this.addError('UserNotExistsErrorType', `userId: ${userId}`)
    }

    return { message: 'Comment Added Successfully' }
  }
}
