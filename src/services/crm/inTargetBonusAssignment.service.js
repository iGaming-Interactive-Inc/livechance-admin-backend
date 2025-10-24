import ServiceBase from '../../libs/serviceBase';
import { BONUS_STATUS } from '../../libs/constants';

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
        const {
          id,
          bonusId,
          userId,
          expiresAt,
          createdAt,
          updatedAt,
          ...rest
        } = assignment.get({ plain: true });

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

      // Always return an array, even if empty
      return formattedAssignments;
    } catch (error) {
      console.error('Error fetching bonus assignments:', error);
      // Return empty array on error
      return [];
    }
  }
}
