import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import { BONUS_STATUS, DEPOSIT_BONUS_TRANSACTION_STATUS, PAYMENT_METHODS, USER_TYPES } from '../../libs/constants'
import { getBonusExpiryDate } from '../../utils/bonus.utils'
import { plus } from 'number-precision'

const schema = {
  type: 'object',
  properties: {
    bonusId: { type: 'string' },
    userId: { type: 'string' },
    bonusType: { type: 'string' }
  },
  required: ['bonusId', 'bonusType']
}

const constraints = ajv.compile(schema)

export default class CreateUserBonusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Bonus: BonusModel,
        Wallet: WalletModel,
        UserBonus: UserBonusModel,
        PaymentTransaction: PaymentTransactionModel
      },
      sequelizeTransaction
    } = this.context

    const { bonusId, bonusType, userId } = this.args

    const bonusSettingsInfo = await BonusModel.findOne({
      where: {
        id: bonusId,
        bonusType
      },
      transaction: sequelizeTransaction
    })

    if (!bonusSettingsInfo) {
      return 'bonus is not set'
    }
    const expiryDate = getBonusExpiryDate((bonusSettingsInfo.daysToClear * 24))

    const newBonus = {
      bonusId: bonusSettingsInfo.id,
      userId,
      bonusType: bonusSettingsInfo.bonusType,
      bonusAmount: bonusSettingsInfo.joiningBonusAmount,
      directBonusAmount: bonusSettingsInfo.joiningBonusAmount,
      status: BONUS_STATUS.CLAIMED,
      expiresAt: expiryDate,
      readyToClaimAt: Date.now()
    }

    const newUserBonus = await UserBonusModel.create(newBonus, {
      transaction: sequelizeTransaction
    })

    const userWallet = await WalletModel.findOne({
      where: { ownerId: userId, primary: true },
      transaction: sequelizeTransaction
    })
    // const userWallet = user.wallets?.length ? user.wallets[0] : null

    await userWallet.reload({ lock: { level: sequelizeTransaction.LOCK.UPDATE, of: WalletModel }, transaction: sequelizeTransaction })

    userWallet.amount = plus(userWallet.amount, newUserBonus.bonusAmount)

    await userWallet.save({ transaction: sequelizeTransaction })

    const bonusTransactionObj = {
      actioneeType: USER_TYPES.USER,
      actioneeId: userId,
      amount: newUserBonus.directBonusAmount,
      status: DEPOSIT_BONUS_TRANSACTION_STATUS.SUCCESS,
      transactionType: bonusType,
      targetWalletId: userWallet.id,
      currencyId: userWallet.currencyId,
      paymentMethod: PAYMENT_METHODS.BONUS,
      isSuccess: true
    }

    const bonusTransaction = await PaymentTransactionModel.create(bonusTransactionObj, { transaction: sequelizeTransaction })

    newUserBonus.status = BONUS_STATUS.CLAIMED
    newUserBonus.claimedCount = +1
    newUserBonus.claimedAt = new Date()
    newUserBonus.transactionId = bonusTransaction.transactionId

    await newUserBonus.save({ transaction: sequelizeTransaction })

    // await axios.post(`${config.get('user_backend_app_url')}/api/v1/bonus/claim-user-bonus`, {
    //   bonusId: newBonus.id,
    //   bonusType: newBonus.bonusType
    // })

    return newUserBonus.toJSON()
  }
}
