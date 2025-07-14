import { Op } from 'sequelize'
import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import _ from 'lodash'

const schema = {
  type: 'object',
  properties: {
    bonusType: { type: 'string' },
    limit: { type: 'string' },
    offset: { type: 'string' },
    id: { type: 'string' },
    promotionTitle: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all bonus details
 * @export
 * @class GetAllRewardsService
 * @extends {ServiceBase}
 */
export default class GetAllRewardsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    const { bonusType, limit, offset, promotionTitle, id } = this.args

    const whereCondition = {
      ...((promotionTitle)
        ? { promotionTitle: { [Op.iLike]: `%${promotionTitle}%` } }
        : {}),
      bonusType: bonusType,
      id: id
    }

    const filterBonuses = _.omitBy(whereCondition, _.isNil)

    try {
      const bonuses = await BonusModel.findAndCountAll({
        where: filterBonuses,
        limit,
        offset,
        order: [
          ['id', 'ASC']
        ],
        transaction: sequelizeTransaction
      })

      return bonuses
    } catch (error) {
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
