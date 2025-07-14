import ServiceBase from '../../libs/serviceBase'

export default class GetTotalTipService extends ServiceBase {
  async run () {
    const {
      dbModels: {
        Host: HostModel,
        HostWalletTransaction: HostWalletTransactionModel
      },
      sequelizeTransaction
    } = this.context
    const { hostId } = this.args
    console.log(' this.args-----------', this.args)
    try {
      const host = await HostModel.findByPk(hostId)
      if (!host) return this.addError('HostNotFoundErrorType', `HostId ${hostId}`)
      console.log('host----------', host)

      const totalTip = await HostWalletTransactionModel.sum('amount', {
        where: {
          hostId: hostId,
          transactionType: 'tip_credit'
        },
        transaction: sequelizeTransaction
      })

      console.log('totalTip-----------', totalTip)
      return { result: totalTip, successful: true, errors: [] }
    } catch (error) {
      console.log(error)
      return this.addError('GetTotalTipErrorType', error.message)
    }
  }
}
