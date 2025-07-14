import ajv from '../libs/ajv'

const affiliateStats = {
  $id: '/affiliateStats.json',
  type: 'object',
  properties: {
    id: { type: 'string' },
    affiliateId: { type: 'string' },
    totalClicks: { type: 'number' },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' }
  }
}

ajv.addSchema(affiliateStats)
