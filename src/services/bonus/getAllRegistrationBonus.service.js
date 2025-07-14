import { BONUS_TYPES } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

/**
 * Provides service to show all registration bonus details
 * @export
 * @class GetJoiningBonusService
 * @extends {ServiceBase}
 */
export default class GetAllRegistrationBonusService extends ServiceBase {
  async run () {
    const {
      dbModels: { Bonus: BonusModel },
      sequelizeTransaction
    } = this.context

    try {
      const bonuses = await BonusModel.findAll({
        where: { bonusType: BONUS_TYPES.REGISTRATION },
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
