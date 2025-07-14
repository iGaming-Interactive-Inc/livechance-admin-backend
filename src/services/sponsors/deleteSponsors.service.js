import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    sponsorId: { type: 'string' }
  }
}
const constraints = ajv.compile(schema)

export default class DeleteSponsorService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { AdSponsor: AdSponsorModel },
      sequelizeTransaction
    } = this.context

    await AdSponsorModel.destroy({
      where: { id: this.args.sponsorId },
      transaction: sequelizeTransaction
    })
    return { message: 'Sponsor deleted successfully' }
  }
}
