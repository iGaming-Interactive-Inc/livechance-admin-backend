'use strict'

import ajv from '../../libs/ajv'
import axios from 'axios'
import { plus } from 'number-precision'
import { Op } from 'sequelize'
import config from '../../configs/app.config'
import { createHMACSignature } from '../../helpers/encryption.helpers'
import CreateStreamerReferralCommissionService from './createStreamerReferralCommission.service'
import {
  DEFAULT_GAME_ID,
  PAYMENT_METHODS,
  SOURCE_TYPES,
  STREAM_COMMISSIONS,
  TRANSACTION_STATUS,
  TRANSACTION_TYPES,
  USER_TYPES
} from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    userId: { type: ['number', 'string'] },
    meetingId: { type: 'string' }
  },
  required: ['userId', 'meetingId']
}

const constraints = ajv.compile(schema)

export default class EndLiveStreamService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        LiveStreamMetadata: LiveStreamMetadataModel,
        User: UserModel,
        AtomicRouletteBet: BetModel,
        Wallet: WalletModel,
        PaymentTransaction: PaymentTransactionModel
      },
      sequelizeTransaction
    } = this.context

    const { userId, meetingId } = this.args

    const userDetails = await UserModel.findOne({
      where: { id: userId, isLiveStreamingActive: true },
      include: {
        model: LiveStreamMetadataModel,
        where: { meetingId, isLiveStreamActive: true },
        as: 'liveStreams'
      },
      transaction: sequelizeTransaction
    })

    if (!userDetails) return this.addError('UserNotFoundErrorType', `userId ${userId}`)

    const liveStream = userDetails?.liveStreams?.[0]
    if (!liveStream) return this.addError('RecordNotFoundErrorType', 'Active live stream not found')

    const isCreatorMode = liveStream?.moreDetails?.isCreatorMode || false

    const bets = await BetModel.findAll({
      where: {
        meetingId,
        userId: { [Op.ne]: userId }
      },
      attributes: ['betAmount', 'currencyId'],
      transaction: sequelizeTransaction
    })

    if (bets.length) {
      const totals = bets.reduce((acc, bet) => {
        acc[bet.currencyId] = (acc[bet.currencyId] || 0) + Number(bet.betAmount)
        return acc
      }, {})

      const liveCashTotal = totals[1] || 0
      const blueChipTotal = totals[2] || 0

      const liveCashComp = Math.round(liveCashTotal * STREAM_COMMISSIONS.TOTAL_PLAY * 100) / 100
      const blueChipComp = Math.round(blueChipTotal * STREAM_COMMISSIONS.TOTAL_PLAY * 100) / 100

      await this.handleWalletCredit({
        userId,
        amount: liveCashComp,
        currencyId: 1,
        WalletModel,
        PaymentTransactionModel,
        sequelizeTransaction,
        meetingId,
        description: `Total LiveCash played ${liveCashTotal} and Host compensation (${STREAM_COMMISSIONS.TOTAL_PLAY * 100}%) from total play - LiveCash`
      })

      await this.handleWalletCredit({
        userId,
        amount: blueChipComp,
        currencyId: 2,
        WalletModel,
        PaymentTransactionModel,
        sequelizeTransaction,
        meetingId,
        description: `Total BlueChip played ${blueChipTotal} and Host compensation (${STREAM_COMMISSIONS.TOTAL_PLAY * 100}%) from total play - BlueChips`
      })

      if (!isCreatorMode) {
        if (liveCashComp > 0) {
          await CreateStreamerReferralCommissionService.run(
            { streamerId: userId, compensationAmount: liveCashComp, currencyId: 1, meetingId },
            this.context
          )
        }

        if (blueChipComp > 0) {
          await CreateStreamerReferralCommissionService.run(
            { streamerId: userId, compensationAmount: blueChipComp, currencyId: 2, meetingId },
            this.context
          )
        }
      }
    }

    await this.endStream(liveStream, userDetails, sequelizeTransaction)
    console.log('✌️userDetails --->', userDetails)

    const data = { userId, meetingId }
    console.log('✌️data --->', data)
    try {
      const signature = createHMACSignature(
        data,
        config.get('game_engine_request_validation_security_key')
      )

      const gameUrl = await axios.post(
        `${config.get('game_engine_url')}/atomic-roulette/end-stream-from-admin`,
        data,
        { headers: { 'x-request-sign': signature } }
      )
      console.log('✌️gameUrl --->', gameUrl)
    } catch (error) {
      console.log('✌️error 150 --->', error)
      return this.addError('SomethingWentWrongErrorType', 'Failed to notify game engine')
    }

    return {
      message: 'Live stream ended successfully'
    }
  }

  async endStream (liveStream, userDetails, transaction) {
    console.log('✌️userDetails --->', userDetails)
    console.log('✌️liveStream --->', liveStream)
    userDetails.isLiveStreamingActive = false
    await userDetails.save({ transaction })

    await liveStream.update(
      {
        isLiveStreamActive: false,
        updatedAt: new Date(),
        endTime: new Date(),
        moreDetails: {
          ...(liveStream.moreDetails || {}),
          streamEndedBy: 'admin'
        }
      },
      { transaction }
    )
    console.log('Live stream status updated in database')
  }

  async handleWalletCredit ({
    userId,
    amount,
    currencyId,
    WalletModel,
    PaymentTransactionModel,
    sequelizeTransaction,
    meetingId,
    description
  }) {
    if (!amount || amount <= 0) return

    const wallet = await WalletModel.findOne({
      where: { ownerId: userId, currencyId },
      transaction: sequelizeTransaction
    })

    if (!wallet) return this.addError('WalletNotFoundErrorType', `wallet userId ${userId}`)

    wallet.amount = plus(wallet.amount, amount)
    await wallet.save({ transaction: sequelizeTransaction })

    await PaymentTransactionModel.create(
      {
        actioneeType: USER_TYPES.USER,
        actioneeId: userId,
        amount,
        status: TRANSACTION_STATUS.PAID,
        transactionType: TRANSACTION_TYPES.HOST_COMPENSATION,
        targetWalletId: wallet.id,
        currencyId,
        paymentMethod: PAYMENT_METHODS.SYSTEM,
        isSuccess: true,
        moreDetails: {
          sourceType: SOURCE_TYPES.HOST_COMPENSATION,
          meetingId,
          gameId: DEFAULT_GAME_ID.ATOMIC_ROULETTE,
          commissionRate: STREAM_COMMISSIONS.TOTAL_PLAY
        },
        comments: description
      },
      { transaction: sequelizeTransaction }
    )
  }
}
