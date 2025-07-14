import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { Op } from 'sequelize'
import moment from 'moment'
import { omitBy, isNil } from 'lodash'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    search: { type: 'string' },
    startDate: { type: 'string' },
    endDate: { type: 'string' },
    userId: { type: 'string' },
    mailId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetUserMailService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        CustomMail: CustomMailModel
      },
      sequelizeTransaction
    } = this.context

    const { limit, offset, search, startDate, endDate, userId, mailId } = this.args

    const whereCondition = {
      receiverMail: (search)
        ? {
            [Op.iLike]: `%${search}%`
          }
        : null,
      receiverId: userId || null,
      createdAt: (startDate && endDate) ? { [Op.between]: [moment(startDate).startOf('day'), moment(endDate).endOf('day')] } : null
    }

    const filterCondition = omitBy(whereCondition, isNil)

    if (mailId) {
      const mailDetails = await CustomMailModel.findOne({
        where: { id: mailId },
        transaction: sequelizeTransaction
      })

      if (!mailDetails) return { message: 'No mail found', mailDetails: { count: 0, rows: [] } }
      else return { message: 'MailDetail fetched successfully', mailDetails: { count: 1, rows: [mailDetails] } }
    } else {
      const mailDetails = await CustomMailModel.findAndCountAll({
        where: filterCondition,
        order: [['id', 'desc']],
        limit: limit || 15,
        offset: offset || 0,
        transaction: sequelizeTransaction
      })
      console.log(mailDetails)
      if (!mailDetails.count) return { message: 'No mail found', mailDetails }
      else return { message: 'MailDetail fetched successfully', mailDetails }
    }
  }
}
