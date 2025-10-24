import { minus, plus, times } from 'number-precision'
import {
  SOURCE_TYPES,
  TURNAROUND_MULTIPLIERS,
  WALLET_SOURCE_STATUS
} from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'number' },
    amount: { type: 'number', minimum: 0.01 },
    eventName: { type: 'string', maxLength: 200 },
    bonusId: { type: 'number' },
    expiryDays: { type: 'number', default: 7 },
    description: { type: 'string', maxLength: 500 }
  },
  required: ['userId', 'amount', 'eventName']
}

/**
 * Service to distribute festive/event bonus to users from admin panel
 * Festive bonuses have a 3× turnaround requirement
 *
 * @class DistributeFestiveBonusService
 */
export default class DistributeFestiveBonusService extends ServiceBase {
  static get schema () {
    return schema
  }

  async run () {
    const {
      userId,
      amount,
      eventName,
      bonusId = null,
      expiryDays = 7,
      description = ''
    } = this.args

    const {
      dbModels: {
        User: UserModel,
        Wallet: WalletModel,
        WalletSource: WalletSourceModel
       },
      sequelizeTransaction
    } = this.context

    try {
      // Get user
      const user = await UserModel.findByPk(userId, {
        include: [{
          model: WalletModel,
          as: 'wallets',
          where: { currencyCode: 'SC' }
        }],
        transaction: sequelizeTransaction
      })

      if (!user) {
        throw new Error('User not found')
      }

      const scWallet = user.wallets?.[0]
      if (!scWallet) {
        throw new Error('User SC wallet not found')
      }

      // Calculate turnaround requirement
      const turnaroundMultiplier = TURNAROUND_MULTIPLIERS.FESTIVE
      const requiredPlaythrough = times(amount, turnaroundMultiplier)

      // Calculate expiry date (optional)
      let expiresAt = null
      if (expiryDays && expiryDays > 0) {
        expiresAt = new Date()
        expiresAt.setDate(expiresAt.getDate() + expiryDays)
      }

      // Create wallet source entry
      const walletSource = await WalletSourceModel.create({
        userId: user.id,
        walletId: scWallet.id,
        sourceType: SOURCE_TYPES.FESTIVE,
        initialAmount: amount,
        turnaroundMultiplier,
        requiredPlaythrough,
        completedPlaythrough: 0,
        redeemableAmount: 0,
        status: WALLET_SOURCE_STATUS.ACTIVE,
        bonusId,
        expiresAt,
        moreDetails: {
          eventName,
          description,
          distributedBy: 'admin',
          distributedAt: new Date()
        }
      }, { transaction: sequelizeTransaction })

      // Update wallet SC balance
      const newBalance = plus(scWallet.scCoin, amount)
      await scWallet.update({
        scCoin: newBalance
      }, { transaction: sequelizeTransaction })

      await sequelizeTransaction.commit()

      return {
        success: true,
        walletSource,
        message: `Festive bonus of ${amount} SC distributed successfully for "${eventName}". Requires ${requiredPlaythrough} SC wagering (3× multiplier).${expiresAt ? ` Expires on ${expiresAt.toISOString()}.` : ''}`,
        details: {
          userId: user.id,
          amount,
          eventName,
          turnaroundMultiplier,
          requiredPlaythrough,
          expiresAt: expiresAt || null,
          newScBalance: newBalance
        }
      }
    } catch (error) {
      await sequelizeTransaction.rollback()
      throw error
    }
  }
}
