import ajv from '../libs/ajv'

const transaction = {
  $id: '/transaction.json',
  type: 'object',
  properties: {
    id: { type: 'string' },
    actioneeType: { type: 'string' },
    actioneeId: { type: 'string' },
    sourceWalletId: { type: ['string', 'null'] },
    targetWalletId: { type: ['string', 'null'] },
    amount: { type: 'number' },
    status: { type: 'string' },
    comments: { type: ['string', 'null'] },
    transactionType: { type: ['string', 'null'] },
    gameId: { type: ['string', 'null'] },
    betId: { type: ['number', 'null'] },
    debitTransactionId: { type: ['string', 'null'] },
    paymentMethod: { type: ['string', 'null'] },
    coinPaymentTxnId: { type: ['string', 'null'] },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' },
    sourceWallet: {
      type: ['object', 'null'],
      properties: {
        id: { $ref: '/wallet.json#/properties/id' },
        amount: { $ref: '/wallet.json#/properties/amount' },
        primary: { $ref: '/wallet.json#/properties/primary' },
        currencyId: { $ref: '/wallet.json#/properties/currencyId' },
        ownerType: { $ref: '/wallet.json#/properties/ownerType' },
        ownerId: { $ref: '/wallet.json#/properties/ownerId' },
        nonCashAmount: { $ref: '/wallet.json#/properties/nonCashAmount' },
        walletAddress: {
          $ref: '/wallet.json#/properties/walletAddress'
        },
        createdAt: { $ref: '/wallet.json#/properties/createdAt' },
        updatedAt: { $ref: '/wallet.json#/properties/updatedAt' },
        currency: {
          type: 'object',
          properties: {
            id: { $ref: '/currency.json#/properties/id' },
            name: { $ref: '/currency.json#/properties/name' },
            code: { $ref: '/currency.json#/properties/code' },
            primary: { $ref: '/currency.json#/properties/primary' },
            exchangeRate: {
              $ref: '/currency.json#/properties/exchangeRate'
            },
            isFiat: { $ref: '/currency.json#/properties/isFiat' },
            units: { $ref: '/currency.json#/properties/units' },
            createdAt: { $ref: '/currency.json#/properties/createdAt' },
            updatedAt: { $ref: '/currency.json#/properties/updatedAt' }
          }
        }
      }
    },
    targetWallet: {
      type: ['object', 'null'],
      properties: {
        id: { $ref: '/wallet.json#/properties/id' },
        amount: { $ref: '/wallet.json#/properties/amount' },
        primary: { $ref: '/wallet.json#/properties/primary' },
        currencyId: { $ref: '/wallet.json#/properties/currencyId' },
        ownerType: { $ref: '/wallet.json#/properties/ownerType' },
        ownerId: { $ref: '/wallet.json#/properties/ownerId' },
        nonCashAmount: { $ref: '/wallet.json#/properties/nonCashAmount' },
        walletAddress: {
          $ref: '/wallet.json#/properties/walletAddress'
        },
        createdAt: { $ref: '/wallet.json#/properties/createdAt' },
        updatedAt: { $ref: '/wallet.json#/properties/updatedAt' },
        currency: {
          type: 'object',
          properties: {
            id: { $ref: '/currency.json#/properties/id' },
            name: { $ref: '/currency.json#/properties/name' },
            code: { $ref: '/currency.json#/properties/code' },
            primary: { $ref: '/currency.json#/properties/primary' },
            exchangeRate: {
              $ref: '/currency.json#/properties/exchangeRate'
            },
            isFiat: { $ref: '/currency.json#/properties/isFiat' },
            units: { $ref: '/currency.json#/properties/units' },
            createdAt: { $ref: '/currency.json#/properties/createdAt' },
            updatedAt: { $ref: '/currency.json#/properties/updatedAt' }
          }
        }
      }
    }
  }
}
ajv.addSchema(transaction)
