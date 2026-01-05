import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

/**
 * Tequity Originals List Games Service
 *
 * Lists all casino games from Tequity Originals with pagination
 */

const schema = {
  type: 'object',
  properties: {
    page: { type: 'number', minimum: 1 },
    limit: { type: 'number', minimum: 1, maximum: 100 },
    search: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class TequityListGamesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      console.log('[Tequity] Listing games...')

      const {
        dbModels: {
          CasinoGame: CasinoGameModel,
          GameProvider: GameProviderModel,
          GameCategory: GameCategoryModel
        },
        sequelize,
        sequelizeTransaction
      } = this.context

      const {
        page = 1,
        limit = 20,
        search = ''
      } = this.args

      const offset = (page - 1) * limit

      const provider = await GameProviderModel.findOne({
        where: {
          name: 'tequity'
        },
        transaction: sequelizeTransaction
      })

      if (!provider) {
        return this.addError('TequityProviderNotFound', 'Tequity Originals provider not found in the system')
      }

      // Build where clause
      const whereClause = {
        providerId: provider.id
      }

      if (search) {
        whereClause.gameName = {
          [sequelize.Sequelize.Op.iLike]: `%${search}%`
        }
      }

      const { rows: games, count: total } = await CasinoGameModel.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: GameProviderModel,
            as: 'provider'
          },
          {
            model: GameCategoryModel,
            as: 'gameCategory'
          }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']],
        transaction: sequelizeTransaction
      })

      console.log(`[Tequity] Found ${total} games`)

      return {
        games,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / limit)
        }
      }
    } catch (error) {
      console.error('[Tequity] Error in ListGamesService:', error)
      return this.addError('ListGamesError', error.message)
    }
  }
}
