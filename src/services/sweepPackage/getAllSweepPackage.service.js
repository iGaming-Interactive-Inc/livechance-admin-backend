import _ from 'lodash'
import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'
import moment from 'moment'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    status: { type: 'string' },
    adminId: { type: 'string' },
    productId: { type: 'string' },
    fromDate: { type: 'string' },
    toDate: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetAllSweepPackagesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { SweepPackage: SweepPackageModel },
      sequelizeTransaction
    } = this.context

    const {
      limit,
      offset,
      status,
      adminId,
      productId,
      fromDate,
      toDate
    } = this.args

    const whereCondition = {
      ...((status) ? { status } : {}),
      ...((adminId) ? { adminId } : {}),
      ...((productId) ? { productId: { [Op.iLike]: `%${productId}%` } } : {}),
      ...((fromDate && toDate)
        ? { createdAt: { [Op.between]: [moment(fromDate).startOf('day'), moment(toDate).endOf('day')] } }
        : {})
    }

    const filterData = _.omitBy(whereCondition, _.isNil)

    const allPackages = await SweepPackageModel.findAndCountAll({
      where: filterData,
      limit,
      offset,
      order: [['id', 'DESC']],
      transaction: sequelizeTransaction
    })

    return allPackages
  }
}
