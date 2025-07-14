import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    affiliatedBy: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

/**
 * Provides service to show associated users of given affiliate code
 * @export
 * @class GetAffiliatedUsersService
 * @extends {ServiceBase}
 */
export default class GetAffiliatedUsersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        User: UserModel,
        Transaction: TransactionModel
      },
      sequelizeTransaction,
      sequelize
    } = this.context
    const { affiliatedBy } = this.args

    const affiliateUsers = await UserModel.findAll({
      where: { affiliatedBy },
      attributes: [
        'id', 'userName', 'email', 'active', 'createdAt',
        [
          sequelize.literal('sum(case when "transactions"."transaction_type" = \'bet\' then "transactions"."amount" else 0 end)'),
          'totalCustomBet'
        ],
        [
          sequelize.literal('sum(case when "transactions"."transaction_type" = \'win\' then "transactions"."amount" else 0 end)'),
          'totalCustomWin'
        ]
      ],
      include: [
        {
          model: TransactionModel,
          as: 'transactions',
          attributes: []
        }
      ],
      group: ['User.id'],
      order: [['id', 'ASC']],
      transaction: sequelizeTransaction
    })

    return { affiliateUsers }
  }
}
