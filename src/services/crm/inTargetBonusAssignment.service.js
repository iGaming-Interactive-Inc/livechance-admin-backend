import { Op } from 'sequelize';
import ServiceBase from '../../libs/serviceBase';
import { BONUS_STATUS } from '../../libs/constants'

export default class BonusAssignmentService extends ServiceBase {
  async run() {

    const {
      dbModels: { UserBonus: UserBonusModel },
    } = this.context;

    try {
      const bonusAssignments = await UserBonusModel.findAll({
        where: {
          status: BONUS_STATUS.CLAIMED,
        },
        attributes: [
          'id',
          'bonusId',
          'userId',
          'expiresAt',
          'createdAt',
          'updatedAt',
        ],
      });

      const formattedAssignments = bonusAssignments.map((assignment) => {
        const assignmentPlain = assignment.get({ plain: true });
        const {
          createdAt,
          updatedAt,
          expiresAt,
          id,
          bonusId,
          userId,
          ...rest
        } = assignmentPlain;

        return {
          ...rest,
          assignment_id: id,
          bonus_id: bonusId,
          player_id: userId,
          expires_at: expiresAt,
          created_at: createdAt,
          updated_at: updatedAt,
        };
      });

      if (formattedAssignments.length === 0) {
        return { message: 'No data found.' };
      }

      return formattedAssignments;
    } catch (error) {
      this.addError('InternalServerErrorType');
    }
  }
}
