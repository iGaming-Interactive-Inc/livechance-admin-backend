import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' },

    goldCoin: { type: 'number' },
    sweepCoin: { type: 'number' },
    amountInUsd: { type: 'number' },
    bonusPercentage: { type: 'number' },

    description: { type: 'string' },
    status: { type: 'string', enum: ['active', 'inactive'] },
    productId: { type: 'string' },

    imageUrl: { type: 'string' },
    validTill: { type: 'string' },

    moreDetails: {
      type: 'object'
    }
  }
}

const constraints = ajv.compile(schema)

export default class UpdateSweepPackageService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { SweepPackage: SweepPackageModel },
      sequelizeTransaction
    } = this.context

    const {
      id,
      goldCoin,
      sweepCoin,
      amountInUsd,
      description,
      status,
      bonusPercentage,
      imageUrl,
      validTill,
      moreDetails,
      productId
    } = this.args

    // Check if sweep package exists
    const existing = await SweepPackageModel.findOne({
      where: { id },
      transaction: sequelizeTransaction
    })

    if (!existing) {
      return this.addError(
        'SweepPackageNotFoundError',
        `Sweep package with id ${id} does not exist`
      )
    }

    // Build update payload
    const updateData = {
      ...(goldCoin !== undefined && { goldCoin }),
      ...(sweepCoin !== undefined && { sweepCoin }),
      ...(amountInUsd !== undefined && { amountInUsd }),
      ...(description !== undefined && { description }),
      ...(status !== undefined && { status }),
      ...(bonusPercentage !== undefined && { bonusPercentage }),
      ...(imageUrl !== undefined && { imageUrl }),
      ...(validTill !== undefined && { validTill }),
      ...(moreDetails !== undefined && { moreDetails }),
      ...(productId !== undefined && { productId })
    }

    // Update row
    await SweepPackageModel.update(updateData, {
      where: { id },
      transaction: sequelizeTransaction
    })

    // Fetch updated row
    const updated = await SweepPackageModel.findOne({
      where: { id },
      transaction: sequelizeTransaction
    })

    return {
      message: 'Sweep package updated successfully',
      sweepPackage: updated
    }
  }
}
