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

export default class ContactService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { from, to } = this.args

    const {
      dbModels: { User: UserModel }
    } = this.context

    try {
      const users = await UserModel.findAll({
        where: {
          created_at: {
            [Op.gte]: new Date(from),
            [Op.lt]: new Date(to)
          }
        },
        attributes: [
          // 'userUniqueId',
          'id',
          'email',
          'phone',
          'createdAt',
          'updatedAt'
        ]
      })

      const modifiedusers = users.map(user => {
        const userPlain = user.get({ plain: true })
        const {
          createdAt,
          updatedAt,
          email,
          phone,
          id,
          ...rest
        } = userPlain

        return {
          ...rest,
          player_id: id,
          email: email,
          phone: phone,
          created_at: createdAt,
          updated_at: updatedAt
        }
      })
        if (modifiedusers.length === 0) {
      return { message: 'No data found for the given date range.' }
      }
      return modifiedusers
    } catch (error) {
      this.addError('InternalServerErrorType')
    }
  }
}
