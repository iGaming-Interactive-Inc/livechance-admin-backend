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
 * @class LoginService
 * @extends {ServiceBase}
 */
export default class LoginService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { from, to } = this.args
    const { dbModels: { User: UserModel } } = this.context

    try {
      // Build optional date filter
      const dateFilter = (from && to) ? {
        created_at: {
          [Op.gte]: new Date(from),
          [Op.lt]: new Date(to)
        }
      } : {}
      console.log("11111111111111111",dateFilter);

      // Fetch users from DB
      const users = await UserModel.findAll({
        where: dateFilter,
        attributes: ['userUniqueId', 'id', 'createdAt', 'updatedAt']
      })

      // Map to required response structure
      const modifiedUsers = users.map(user => {
        const { createdAt, updatedAt, userUniqueId, id, ...rest } = user.get({ plain: true })
        return {
          ...rest,
          id: userUniqueId,
          player_id: id,
          created_at: createdAt,
          updated_at: updatedAt
        }
      })
      console.log("22222222222222",modifiedUsers);
      // Always return array (empty if no users)
      return modifiedUsers

    } catch (error) {
      console.error('LoginService Error:000000000000000000000', error)
      // Return empty array even if DB error to maintain HTTP 200
      return []
    }
  }
}
