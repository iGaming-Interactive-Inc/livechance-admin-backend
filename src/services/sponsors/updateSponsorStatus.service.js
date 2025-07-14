import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    status: { type: 'boolean' },
    sponsorId: { type: 'string' }
  },
  required: ['status', 'sponsorId']
}
const constraints = ajv.compile(schema)

export default class UpdateSponsorStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdSponsor: AdSponsorModel },
      sequelizeTransaction
    } = this.context
    const { status, sponsorId } = this.args

    const adSponsor = await AdSponsorModel.update(
      { enabled: status },
      {
        where: { id: sponsorId },
        transaction: sequelizeTransaction
      }
    )

    if (!adSponsor) {
      return this.addError('SomethingWentWrongErrorType', `sponsorId: ${sponsorId}`)
    }

    return adSponsor
  }
}
