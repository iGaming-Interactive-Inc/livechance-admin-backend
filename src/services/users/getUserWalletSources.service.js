import { Op } from 'sequelize'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'number' },
    status: { type: 'string', enum: ['active', 'completed', 'redeemed', 'expired'] },
    sourceType: { type: 'string', enum: ['purchase', 'welcome', 'cashback', 'festive', 'referral'] },
    limit: { type: 'number', default: 20, maximum: 100 },
    offset: { type: 'number', default: 0 }
  },
  required: ['userId']
}

/**
 * Service to get user's wallet sources for admin panel
 * Shows all SC sources with their playthrough progress
 *
 * @class GetUserWalletSourcesService
 */
export default class GetUserWalletSourcesService extends ServiceBase {
  static get schema () {
    return schema
  }

  async run () {
    const {
      userId,
      status,
      sourceType,
      limit = 20,
      offset = 0
    } = this.args

    const {
      dbModels: {
        WalletSource: WalletSourceModel,
        Wallet: WalletModel,
        Bonus: BonusModel,
        User: UserModel
       },
      sequelizeTransaction
    } = this.context

    const where = { userId }

    if (status) {
      where.status = status
    }

    if (sourceType) {
      where.sourceType = sourceType
    }

    const { count, rows: walletSources } = await WalletSourceModel.findAndCountAll({
      where,
      include: [
        {
          model: WalletModel,
          as: 'Wallet',
          attributes: ['id', 'currencyCode', 'scCoin', 'amount']
        },
        {
          model: BonusModel,
          as: 'Bonus',
          required: false,
          attributes: ['id', 'bonusName', 'bonusType']
        }
      ],
      order: [['createdAt', 'DESC']],
      limit,
      offset
    })

    // Calculate progress percentages
    const sourcesWithProgress = walletSources.map(source => {
      const progressPercent = source.requiredPlaythrough > 0
        ? Math.min(100, (source.completedPlaythrough / source.requiredPlaythrough) * 100)
        : 0

      return {
        ...source.toJSON(),
        progressPercent: progressPercent.toFixed(2),
        remainingPlaythrough: Math.max(0, source.requiredPlaythrough - source.completedPlaythrough)
      }
    })

    // Calculate totals
    const activeSources = walletSources.filter(s => s.status === 'active')
    const totalRedeemable = activeSources.reduce((sum, s) => sum + s.redeemableAmount, 0)
    const totalLocked = activeSources.reduce((sum, s) => sum + (s.initialAmount - s.redeemableAmount), 0)
    const totalRemainingPlaythrough = activeSources.reduce(
      (sum, s) => sum + Math.max(0, s.requiredPlaythrough - s.completedPlaythrough),
      0
    )

    return {
      success: true,
      walletSources: sourcesWithProgress,
      pagination: {
        total: count,
        limit,
        offset,
        hasMore: offset + limit < count
      },
      summary: {
        totalSources: count,
        activeSources: activeSources.length,
        totalRedeemable,
        totalLocked,
        totalRemainingPlaythrough
      }
    }
  }
}
