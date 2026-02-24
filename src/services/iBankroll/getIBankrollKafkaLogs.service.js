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
    username: { type: 'string' },
    betId: { type: 'string' },
    status: { type: 'string' },
    type: { type: 'string' },
    provider: { type: 'string' },
    currency: { type: 'string' },
    whitelisted: { type: 'string' },
    startDate: { type: 'string' },
    endDate: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

const parseWhitelisted = (value) => {
  if (value === undefined || value === null || value === '') {
    return undefined
  }

  if (typeof value === 'boolean') {
    return value
  }

  if (typeof value === 'string') {
    const normalized = value.toLowerCase()
    if (normalized === 'true') return true
    if (normalized === 'false') return false
  }

  return 'invalid'
}

export default class GetIBankrollKafkaLogsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        IBankrollCasinoLog: IBankrollCasinoLogModel
      },
      sequelizeTransaction
    } = this.context

    const {
      limit,
      offset,
      userId,
      username,
      betId,
      status,
      type,
      provider,
      currency,
      whitelisted,
      startDate,
      endDate
    } = this.args

    const parsedWhitelisted = parseWhitelisted(whitelisted)

    if (parsedWhitelisted === 'invalid') {
      return this.addError('Whitelisted', 'must be true or false')
    }

    const whereCondition = {
      ...(userId ? { userId } : {}),
      ...(username ? { username: { [Op.iLike]: `%${username}%` } } : {}),
      ...(betId ? { betId } : {}),
      ...(status ? { status } : {}),
      ...(type ? { type } : {}),
      ...(provider ? { provider } : {}),
      ...(currency ? { currency } : {}),
      ...(typeof parsedWhitelisted === 'boolean' ? { whitelisted: parsedWhitelisted } : {}),
      ...(startDate && endDate
        ? { createdAt: { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } }
        : {}),
      ...((startDate && !endDate)
        ? { createdAt: { [Op.gte]: moment(startDate).startOf('day') } }
        : {}),
      ...((!startDate && endDate)
        ? { createdAt: { [Op.lte]: moment(endDate).endOf('day') } }
        : {})
    }

    const filters = _.omitBy(whereCondition, _.isNil)

    const logs = await IBankrollCasinoLogModel.findAndCountAll({
      where: filters,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
      transaction: sequelizeTransaction
    })

    return logs
  }
}
