import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    sponsorId: { type: 'string' }
  },
  required: ['sponsorId']
}

const constraints = ajv.compile(schema)

export default class GetSponsorDetailService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdSponsor: AdSponsorModel },
      sequelizeTransaction
    } = this.context

    const sponsorDetail = await AdSponsorModel.findOne({
      where: { id: this.args.sponsorId },
      transaction: sequelizeTransaction
    })

    if (!sponsorDetail) {
      this.addError('SomethingWentWrongErrorType', `Sponsor with ${this.args.sponsorId} not found`)
      return
    }

    return sponsorDetail.toJSON()
  }
}
