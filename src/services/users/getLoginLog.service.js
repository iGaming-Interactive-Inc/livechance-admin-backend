import _ from 'lodash'
import moment from 'moment'
import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    userId: { type: 'string' },
    userName: { type: 'string' },
    startDate: { type: 'string' },
    endDate: { type: 'string' },
    loginIp: { type: 'string' },
    loginDeviceCode: { type: 'string' },
    deviceType: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to get Login Logs
 * @export
 * @class  GetLoginLogsService
 * @extends {ServiceBase}
 */
export default class GetLoginLogsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        LoginLog: LoginLogModel
      },
      sequelizeTransaction
    } = this.context

    const { limit, offset, userId, userName, startDate, endDate, loginIp, loginDeviceCode, deviceType } = this.args

    const whereCondition = {
      userId,
      ...((userName)
        ? { userName: { [Op.iLike]: `%${userName}%` } }
        : {}),
      ...((loginIp)
        ? { loginIp: { [Op.iLike]: `%${loginIp}%` } }
        : {}),
      ...((loginDeviceCode)
        ? { loginDeviceCode: { [Op.iLike]: `%${loginDeviceCode}%` } }
        : {}),
      ...((deviceType !== 'all' && deviceType)
        ? { deviceType: { [Op.iLike]: `%${deviceType}%` } }
        : {}),
      ...((startDate && endDate)
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {})
    }

    const filterLoginLog = _.omitBy(whereCondition, _.isNil)

    const loginLogs = await LoginLogModel.findAndCountAll({
      where: filterLoginLog,
      limit,
      offset,
      order: [
        ['loginTime', 'DESC']
      ],
      transaction: sequelizeTransaction
    })

    return loginLogs
  }
}
