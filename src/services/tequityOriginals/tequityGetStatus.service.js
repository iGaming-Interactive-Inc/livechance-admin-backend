import ServiceBase from '../../libs/serviceBase'
import config from '../../configs/app.config'

/**
 * Tequity Originals Get Status Service
 *
 * Retrieves integration status including:
 * - Configuration status
 * - Total games count
 * - Provider information
 * - Last sync timestamp
 */
export default class TequityGetStatusService extends ServiceBase {
  async run () {
    try {
      console.log('[Tequity] Getting integration status...')

      const {
        dbModels: {
          CasinoGame: CasinoGameModel,
          GameProvider: GameProviderModel,
          GameAggregator: GameAggregatorModel
        },
        sequelizeTransaction
      } = this.context

      const provider = await GameProviderModel.findOne({
        where: {
          name: 'tequity'
        },
        transaction: sequelizeTransaction
      })

      if (!provider) {
        return this.addError('TequityProviderNotFound', 'Tequity Originals provider not found in the system')
      }

      // Count games from Tequity Originals
      const tequityGamesCount = await CasinoGameModel.count({
        where: {
          providerId: provider.id
        },
        transaction: sequelizeTransaction
      })

      // Get provider info
      const tequityProvider = await GameProviderModel.findOne({
        where: {
          name: 'tequity'
        },
        include: [{
          model: GameAggregatorModel
        }],
        transaction: sequelizeTransaction
      })

      const status = {
        configured: !!config.get('tequityOriginals.baseHost'),
        totalGames: tequityGamesCount,
        provider: tequityProvider
          ? {
              id: tequityProvider.id,
              name: tequityProvider.name,
              status: tequityProvider.status,
              aggregator: tequityProvider.gameAggregator?.name
            }
          : null,
        lastSync: null, // Could track this in database
        environment: process.env.NODE_ENV || 'development'
      }

      console.log('[Tequity] Status retrieved successfully')
      return status
    } catch (error) {
      console.error('[Tequity] Error in GetStatusService:', error)
      this.addError('GetStatusError', error.message)
    }
  }
}
