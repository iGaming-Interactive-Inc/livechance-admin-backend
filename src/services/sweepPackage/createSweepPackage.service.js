import ServiceBase from '../../libs/serviceBase.js'
import ajv from '../../libs/ajv.js'

const schema = {
  type: 'object',
  properties: {
    sweepCoin: { type: 'integer' },
    goldCoin: { type: 'integer' },
    adminId: { type: 'integer' },
    amountInUsd: { type: 'number' },
    description: { type: 'string' },
    bonusPercentage: { type: 'number' },
    imageUrl: { type: 'string' },
    validTill: { type: 'string', format: 'date-time' },
    moreDetails: { type: 'object' }
  },
  required: ['sweepCoin', 'goldCoin', 'adminId', 'amountInUsd']
}

const constraints = ajv.compile(schema)

export default class CreateSweepPackageService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { SweepPackage },
      sequelizeTransaction
    } = this.context

    const {
      sweepCoin,
      goldCoin,
      adminId,
      amountInUsd,
      description,
      bonusPercentage,
      imageUrl,
      validTill,
      moreDetails
    } = this.args

    try {
      const createdPackage = await SweepPackage.create({
        sweepCoin,
        goldCoin,
        adminId,
        amountInUsd,
        description,
        bonusPercentage,
        imageUrl,
        validTill,
        moreDetails,
        
      }, {
        transaction: sequelizeTransaction
      })

      return {
        message: 'Sweep package created successfully',
        package: createdPackage
      }
    } catch (error) {
      return this.addError('DatabaseError', error.message)
    }
  }
}
