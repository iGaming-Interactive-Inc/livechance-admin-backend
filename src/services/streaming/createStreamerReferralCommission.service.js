import { plus } from 'number-precision'
import {
  STREAMER_REFERRAL_COMMISSIONS,
  TRANSACTION_STATUS,
  TRANSACTION_TYPES,
  USER_TYPES,
  PAYMENT_METHODS,
  REFERRAL_COMMISSION_TYPE,
  REFERRAL_COMMISSION_STATUS
} from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'
import Logger from '../../libs/logger'

export default class CreateStreamerReferralCommissionService extends ServiceBase {
  async run () {
    const {
      dbModels: {
        User: UserModel,
        ReferralCommission: ReferralCommissionModel,
        Wallet: WalletModel,
        PaymentTransaction: PaymentTransactionModel
      },
      sequelizeTransaction
    } = this.context

    const {
      streamerId,
      compensationAmount,
      currencyId,
      meetingId
    } = this.args

    if (!streamerId || !compensationAmount || !currencyId) {
      Logger.info('Missing required parameters for streamer referral commission')
      return { success: false, message: 'Missing required parameters' }
    }

    if (compensationAmount <= 0) {
      Logger.info('Compensation amount is zero or negative, skipping referral commission')
      return { success: false, message: 'Invalid compensation amount' }
    }

    const streamer = await UserModel.findOne({
      where: { id: streamerId },
      attributes: ['id', 'userName', 'referrerCode'],
      transaction: sequelizeTransaction
    })

    if (!streamer || !streamer.referrerCode) {
      Logger.info('Streamer has no referrer, skipping referral commission')
      return { success: false, message: 'No referrer found for streamer' }
    }

    const referrerChain = []
    let currentReferrerCode = streamer.referrerCode

    for (let level = 1; level <= 3; level++) {
      if (!currentReferrerCode) break

      const referrer = await UserModel.findOne({
        where: { userName: currentReferrerCode },
        attributes: ['id', 'userName', 'referrerCode'],
        include: [{ model: WalletModel, as: 'wallets', where: { currencyId } }],
        transaction: sequelizeTransaction
      })

      if (!referrer) {
        Logger.info(`Level ${level} referrer not found (username: ${currentReferrerCode})`)
        break
      }

      referrerChain.push({
        level,
        user: referrer,
        wallet: referrer.wallets?.[0]
      })

      currentReferrerCode = referrer.referrerCode
    }

    if (referrerChain.length === 0) {
      Logger.info('No valid referrers found in chain')
      return { success: false, message: 'No valid referrers found' }
    }

    const commissionRates = {
      1: STREAMER_REFERRAL_COMMISSIONS.LEVEL_1,
      2: STREAMER_REFERRAL_COMMISSIONS.LEVEL_2,
      3: STREAMER_REFERRAL_COMMISSIONS.LEVEL_3
    }

    const distributedCommissions = []

    for (const { level, user, wallet } of referrerChain) {
      const commissionRate = commissionRates[level] / 100
      const commissionAmount = Math.round(compensationAmount * commissionRate * 100) / 100

      if (!wallet) {
        Logger.info(`Level ${level} referrer (${user.userName}) has no wallet for currency ${currencyId}`)
        continue
      }

      wallet.amount = plus(wallet.amount, commissionAmount)
      await wallet.save({ transaction: sequelizeTransaction })
      try {
        await PaymentTransactionModel.create(
          {
            actioneeType: USER_TYPES.USER,
            actioneeId: user.id,
            amount: commissionAmount,
            status: TRANSACTION_STATUS.PAID,
            transactionType: TRANSACTION_TYPES.STREAMER_REFERRAL_COMMISSION,
            targetWalletId: wallet.id,
            currencyId,
            paymentMethod: PAYMENT_METHODS.SYSTEM,
            isSuccess: true,
            moreDetails: {
              streamerId,
              streamerUsername: streamer.userName,
              level,
              commissionRate: commissionRates[level],
              compensationAmount,
              meetingId
            },
            comments: `Level ${level} streaming referral commission (${commissionRates[level]}%) from streamer ${streamer.userName} (compensation: ${compensationAmount})`
          },
          { transaction: sequelizeTransaction }
        )
      } catch (error) {
        Logger.error('Error creating payment transaction for streamer referral commission', { error, userId: user.id, level })
      }
      try {
        await ReferralCommissionModel.create(
          {
            referrerId: user.id,
            referredUserId: streamerId,
            commissionType: REFERRAL_COMMISSION_TYPE.STREAMER_DEPOSIT,
            commissionPercentage: commissionRates[level],
            commissionAmount,
            status: REFERRAL_COMMISSION_STATUS.CREDITED,
            creditedAt: new Date()
          },
          { transaction: sequelizeTransaction }
        )
      } catch (error) {
        Logger.error('Error creating referral commission record', { error, userId: user.id, level })
      }

      distributedCommissions.push({
        level,
        referrerId: user.id,
        referrerUsername: user.userName,
        commissionAmount,
        commissionRate: commissionRates[level]
      })
    }

    return {
      success: true,
      message: 'Streaming referral commissions distributed successfully',
      data: {
        streamerId,
        streamerUsername: streamer.userName,
        compensationAmount,
        currencyId,
        distributedCommissions
      }
    }
  }
}
