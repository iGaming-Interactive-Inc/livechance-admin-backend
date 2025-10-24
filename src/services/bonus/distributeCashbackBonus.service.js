import { minus, plus, times } from 'number-precision'
import {
  SOURCE_TYPES,
  TURNAROUND_MULTIPLIERS,
  WALLET_SOURCE_STATUS,
  BONUS_TYPES
} from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'number' },
    amount: { type: 'number', minimum: 0.01 },
    bonusId: { type: 'number' },
    expiryDays: { type: 'number', default: 30 },
    reason: { type: 'string', maxLength: 500 }
  },
  required: ['userId', 'amount']
}

/**
 * Service to distribute cashback bonus to users from admin panel
 * Cashback bonuses have a 5× turnaround requirement
 *
 * @class DistributeCashbackBonusService
 */
export default class DistributeCashbackBonusService extends ServiceBase {
  static get schema () {
    return schema
  }

  async run () {
    const {
      userId,
      amount,
      bonusId = null,
      expiryDays = 30,
      reason = 'Cashback bonus from admin'
    } = this.args

    const {
      dbModels: {
        User: UserModel,
        Wallet: WalletModel,
        WalletSource: WalletSourceModel,
        Bonus: BonusModel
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
      const turnaroundMultiplier = TURNAROUND_MULTIPLIERS.CASHBACK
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
        sourceType: SOURCE_TYPES.CASHBACK,
        initialAmount: amount,
        turnaroundMultiplier,
        requiredPlaythrough,
        completedPlaythrough: 0,
        redeemableAmount: 0,
        status: WALLET_SOURCE_STATUS.ACTIVE,
        bonusId,
        expiresAt,
        moreDetails: {
          distributedBy: 'admin',
          reason,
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
        message: `Cashback bonus of ${amount} SC distributed successfully. Requires ${requiredPlaythrough} SC wagering (5× multiplier).${expiresAt ? ` Expires on ${expiresAt.toISOString()}.` : ''}`,
        details: {
          userId: user.id,
          amount,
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
