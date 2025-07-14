import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string' },
    offset: { type: 'string' },
    partnerType: { type: 'string' },
    search: { type: 'string' },
    sortingOrder: { type: 'string' },
    sortingBy: { type: 'string' }
  },
  required: ['partnerType']
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show affiliate partner details
 * @export
 * @class GetAffiliatePartnersService
 * @extends {ServiceBase}
 */
export default class GetPartnersDetailService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        PartnerDetails: PartnerDetailsModel

      },
      sequelize,
      sequelizeTransaction
    } = this.context

    const { limit, offset, partnerType, sortingBy, sortingOrder } = this.args
    // const whereCondition = {
    //   ...((search) ? { userName: { [Op.iLike]: `%${search}%` } } : {})
    // }
    // const filterCondition = _.omitBy(whereCondition, _.isNil)

    try {
      const affiliate = await PartnerDetailsModel.findAndCountAll({
        where: { partnerType },
        // include:
        // [{
        //   where: filterCondition,
        //   model: UserModel,
        //   attributes: ['id', 'userName', 'email', 'active'],
        //   as: 'user'
        // }],
        limit,
        offset,
        order: [
          sortingBy ? [sortingBy === 'createdAt' ? sortingBy : sequelize.col('user.id'), sortingOrder] : ['createdAt', 'DESC']
        ],
        transaction: sequelizeTransaction
      })
      return affiliate
    } catch (e) {
      console.log(e)
      return this.addError('SomethingWentWrongErrorType', 'Something went wrong')
    }
  }
}
