import ajv from '../libs/ajv'

const adminUser = {
  $id: '/adminUser.json',
  type: 'object',
  properties: {
    id: { type: 'string' },
    firstName: { type: 'string' },
    lastName: { type: 'string' },
    userName: { type: 'string' },
    adminRoleId: { type: 'string' },
    phone: { type: ['string', 'null'] },
    phoneVerified: { type: 'boolean' },
    parentType: { type: ['string', 'null'] },
    parentId: { type: ['number', 'null'] },
    email: { type: 'string' },
    resetPasswordToken: { type: ['string', 'null'] },
    resetPasswordSentAt: { type: ['string', 'null'], format: 'date-time' },
    rememberCreatedAt: { type: ['string', 'null'], format: 'date-time' },
    confirmationToken: { type: ['string', 'null'] },
    confirmedAt: { type: ['string', 'null'], format: 'date-time' },
    confirmationSentAt: { type: ['string', 'null'], format: 'date-time' },
    unconfirmedEmail: { type: ['string', 'null'] },
    active: { type: 'boolean' },
    role: { type: 'object' },
    permission: { type: 'object' },
    twoFactorEnabled: { type: 'boolean' },
    loginTime: { type: ['string', 'null'] },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' }
  }
}

ajv.addSchema(adminUser)
