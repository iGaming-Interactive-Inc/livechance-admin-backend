import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import moment from 'moment'
import _ from 'lodash'
import { USER_TYPES } from '../../libs/constants'

const schema = {
  type: 'object',
  properties: {
    startDate: { type: 'string', format: 'date-time' },
    endDate: { type: 'string', format: 'date-time' },
    userType: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to get registered user
 * @export
 * @class  GetRegisteredUserCountService
 * @extends {ServiceBase}
 */
export default class GetRegisteredUserCountService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        User: UserModel
      },
      sequelizeTransaction
    } = this.context

    const { startDate, endDate, userType } = this.args

    const whereCondition = {
      userType: userType || USER_TYPES.USER,
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }

    const filterUser = _.omitBy(whereCondition, _.isNil)

    const totalRegisteredUsers = await UserModel.count({
      where: filterUser,
      transaction: sequelizeTransaction
    })

    return { totalRegisteredUsers }
  }
}
