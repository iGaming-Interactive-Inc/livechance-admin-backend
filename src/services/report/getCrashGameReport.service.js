import ServiceBase from '../../libs/serviceBase'

export default class GetCrashGameReportService extends ServiceBase {
  async run () {
    const {
      dbModels: { CrashGameRoundDetail: CrashGameRoundDetailModel },
      sequelizeTransaction
    } = this.context

    const { limit, offset } = this.args

    const crashGameReport = await CrashGameRoundDetailModel.findAndCountAll({
      offset,
      limit,
      raw: true,
      transaction: sequelizeTransaction
    })

    return crashGameReport
  }
}
