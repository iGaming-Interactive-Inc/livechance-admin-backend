import ajv from '../libs/ajv'

const affiliates = {
  $id: '/affiliates.json',
  type: 'object',
  properties: {
    id: { type: 'string' },
    code: { type: 'string' },
    url: { type: 'string' },
    status: { type: 'string' },
    ownerType: { type: ['string', 'null'] },
    ownerId: { type: ['string', 'null'] },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' },
    affiliateStats: { $ref: '/affiliateStats.json#' }
  }
}

ajv.addSchema(affiliates)
