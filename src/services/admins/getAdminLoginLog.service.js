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
    adminUserId: { type: 'string' },
    name: { type: 'string' },
    loginIp: { type: 'string' },
    startDate: { type: 'string' },
    endDate: { type: 'string' },
    loginDeviceCode: { type: 'string' },
    deviceType: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to get Admin Login Logs
 * @export
 * @class  GetAdminLoginLogsService
 * @extends {ServiceBase}
 */
export default class GetAdminLoginLogsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        AdminLoginLog: AdminLoginLogModel
      },
      sequelizeTransaction
    } = this.context

    const { limit, offset, adminUserId, name, startDate, endDate, loginIp, loginDeviceCode, deviceType } = this.args

    const whereCondition = {
      adminUserId,
      ...((name)
        ? { name: { [Op.iLike]: `%${name}%` } }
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

    const adminLoginLogs = await AdminLoginLogModel.findAndCountAll({
      where: filterLoginLog,
      limit,
      offset,
      order: [
        ['loginTime', 'DESC']
      ],
      transaction: sequelizeTransaction
    })

    return adminLoginLogs
  }
}
