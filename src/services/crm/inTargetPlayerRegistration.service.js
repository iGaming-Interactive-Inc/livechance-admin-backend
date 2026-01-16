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
 * Provides service to show all CRM details
 * @export
 * @class PlayerRegistrationService
 * @extends {ServiceBase}
 */
export default class PlayerRegistrationService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { from, to } = this.args
    const { dbModels: { User: UserModel } } = this.context

    try {
      // Build optional date filter
      const dateFilter = (from && to)
        ? {
            created_at: {
              [Op.gte]: new Date(from),
              [Op.lt]: new Date(to)
            }
          }
        : {}

      // Fetch players
      const players = await UserModel.findAll({
        where: dateFilter,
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

      // Map to API response
      const modifiedPlayers = players.map(player => {
        const { firstName, lastName, dateOfBirth, createdAt, updatedAt, ...rest } = player.get({ plain: true })
        return {
          ...rest,
          first_name: firstName,
          last_name: lastName,
          birthday: dateOfBirth,
          registered_at: createdAt,
          modified_at: updatedAt
        }
      })

      // Always return array, empty if no players found
      return modifiedPlayers
    } catch (error) {
      console.error('PlayerRegistrationService Error:', error)
      // Return empty array to keep HTTP 200
      return []
    }
  }
}
