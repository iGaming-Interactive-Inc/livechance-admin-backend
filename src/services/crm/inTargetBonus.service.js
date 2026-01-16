import ServiceBase from '../../libs/serviceBase'

export default class BonusService extends ServiceBase {
  get constraints () {
    return {}
  }

  async run () {
    const {
      dbModels: { Bonus: BonusModel }
    } = this.context

    try {
      const bonuses = await BonusModel.findAll({
        where: {
          active: true
        },
        attributes: ['id', 'bonus_type', 'created_at', 'updated_at']
      })

      // eslint-disable-next-line camelcase
      const modifiedBonuses = bonuses.map(bonus => {
        const bonusPlain = bonus.get({ plain: true })
        // eslint-disable-next-line camelcase
        const { created_at, updated_at, id, bonus_type, ...rest } = bonusPlain

        return {
          ...rest,
          bonus_id: id,
          name: bonus_type,
          created_at,
          modified_at: updated_at
        }
      })

      // if (modifiedBonuses.length === 0) {
      //   return { message: 'No data found.' }
      // }

      return modifiedBonuses
    } catch (error) {
      this.addError('InternalServerErrorType')
    }
  }
}
