import { BONUS_TYPES } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

/**
 * Provides service to show all freespins bonus details
 * @export
 * @class GetJoiningBonusService
 * @extends {ServiceBase}
 */
export default class GetAllFreespinsBonusService extends ServiceBase {
  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    try {
      const bonuses = await BonusModel.findAll({
        where: { bonusType: BONUS_TYPES.FREESPINS },
        order: [['createdAt', 'DESC']],
        transaction: sequelizeTransaction
      })

      return {
        bonuses: bonuses.map(bonus => bonus?.toJSON()) || []
      }
    } catch (error) {
      return this.addError('RecordNotFoundErrorType', 'Record Not Found')
    }
  }
}
