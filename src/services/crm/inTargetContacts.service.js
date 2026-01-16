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
 * @class ContactService
 * @extends {ServiceBase}
 */
export default class ContactService extends ServiceBase {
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

      // Fetch users from DB
      const users = await UserModel.findAll({
        where: dateFilter,
        attributes: ['id', 'email', 'phone', 'createdAt', 'updatedAt']
      })

      // Map users to response structure
      const modifiedUsers = users.map(user => {
        const { createdAt, updatedAt, id, email, phone, ...rest } = user.get({ plain: true })
        return {
          ...rest,
          player_id: id,
          email,
          phone,
          created_at: createdAt,
          updated_at: updatedAt
        }
      })

      // Always return array (empty if no users)
      return modifiedUsers
    } catch (error) {
      console.error('ContactService Error:', error)
      // Return empty array in case of error to maintain HTTP 200
      return []
    }
  }
}
