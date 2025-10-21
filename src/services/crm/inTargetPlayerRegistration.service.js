import ajv from '../../libs/ajv'
import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    from: { type: 'string', format: 'date-time' },
    to: { type: 'string', format: 'date-time' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show all crm details
 * @export
 * @class InTargetPlayerRegistration
 * @extends {ServiceBase}
 */

export default class PlayerRegistrationService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { from, to } = this.args

    const {
      dbModels: { User: UserModel }
    } = this.context

    try {
      const players = await UserModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          }
        },
        attributes: [
          'id',
          'firstName',
          'lastName',
          'gender',
          'dateOfBirth',
          'country',
          'createdAt',
          'updatedAt'

        ]
      })

      const modifiedPlayers = players.map(player => {
        const playerPlain = player.get({ plain: true })
        const {
          firstName,
          lastName,
          dateOfBirth,
          createdAt,
          updatedAt,
          ...rest
        } = playerPlain

        return {
          ...rest,
          first_name: firstName,
          last_name: lastName,
          birthday: dateOfBirth,
          registered_at: createdAt,
          modified_at: updatedAt
        }
      })
      if (modifiedPlayers.length === 0) {
      return { message: 'No data found for the given date range.' }
      }
      return modifiedPlayers
    } catch (error) {
      this.addError('InternalServerErrorType')
    }
  }
}
