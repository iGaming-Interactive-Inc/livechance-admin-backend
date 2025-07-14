import _ from 'lodash'
import moment from 'moment'
import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    userName: { type: 'string' },
    email: { type: 'string' },
    status: { type: 'string' },
    firstName: { type: 'string' },
    lastName: { type: 'string' },
    fromRegistration: { type: 'string' },
    toRegistration: { type: 'string' }

  }
}

const constraints = ajv.compile(schema)

export default class GetAllUserService extends ServiceBase {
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
    const { offset, limit, userName, email, status, firstName, lastName, fromRegistration, toRegistration } = this.args

    const whereCondition = {
      ...((userName)
        ? { userName: { [Op.iLike]: `%${userName}%` } }
        : {}),
      ...((email)
        ? { email: { [Op.iLike]: `%${email}%` } }
        : {}),
      ...((firstName)
        ? { firstName: { [Op.iLike]: `%${firstName}%` } }
        : {}),
      ...((lastName)
        ? { lastName: { [Op.iLike]: `%${lastName}%` } }
        : {}),
      ...((fromRegistration && toRegistration)
        ? { createdAt: { [Op.between]: [moment(fromRegistration).startOf('day'), moment(toRegistration).endOf('day')] } }
        : {}),
      active: status
    }

    const filterUsers = _.omitBy(whereCondition, _.isNil)

    const allUsers = await UserModel.findAndCountAll({
      where: filterUsers,
      limit,
      offset,
      order: [
        ['id', 'DESC']
      ],
      attributes: { exclude: ['encryptedPassword'] },
      transaction: sequelizeTransaction
    })

    return allUsers
  }
}
