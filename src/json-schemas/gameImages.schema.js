import ajv from '../libs/ajv'

const gameImages = {
  $id: '/gameImages.json',
  type: 'object',
  properties: {
    id: { type: 'string' },
    gameId: { type: 'string' },
    name: { type: 'string' },
    imageUrl: { type: ['string', 'null'] },
    enabled: { type: 'boolean' },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' }
  }
}

ajv.addSchema(gameImages)
