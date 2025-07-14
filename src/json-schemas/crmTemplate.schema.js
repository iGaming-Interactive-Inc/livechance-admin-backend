import ajv from '../libs/ajv'

const crm = {
  $id: '/crm.json',
  type: 'object',
  properties: {
    id: { type: 'string' },
    category: { type: 'string' },
    subject: { type: 'string' },
    content: { type: 'string' },
    scheduledAt: { type: ['string', 'null'] },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' }
  }
}

ajv.addSchema(crm)
