import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import _ from 'lodash'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    userId: { type: 'string' },
    rating: { type: 'string' },
    search: { type: 'string' },
    sortingOrder: { type: 'string' },
    sortingBy: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show feedbacks details
 * @export
 * @class GetFeedbacksService
 * @extends {ServiceBase}
 */
export default class GetFeedbacksService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Feedbacks: FeedbackModel,
        User: UserModel
      },
      sequelize,
      sequelizeTransaction
    } = this.context

    const { limit, offset, userId, rating, search, sortingBy, sortingOrder } = this.args

    const whereCondition1 = {
      ...((userId) ? { userId } : {}),
      ...((rating) ? { rating } : {})
    }

    const whereCondition2 = {
      ...((search) ? { userName: { [Op.iLike]: `%${search}%` } } : {})
    }

    const filterCondition1 = _.omitBy(whereCondition1, _.isNil)
    const filterCondition2 = _.omitBy(whereCondition2, _.isNil)

    try {
      const affiliate = await FeedbackModel.findAndCountAll({
        where: filterCondition1,
        include:
        [{
          where: filterCondition2,
          model: UserModel,
          attributes: ['id', 'userName', 'email', 'active'],
          as: 'user'
        }],
        limit,
        offset,
        order: [
          sortingBy ? [sortingBy === 'createdAt' ? sortingBy : sequelize.col('user.id'), sortingOrder] : ['createdAt', 'DESC']
        ],
        transaction: sequelizeTransaction
      })
      return affiliate
    } catch (e) {
      return this.addError('SomethingWentWrongErrorType', 'Something went wrong')
    }
  }
}
