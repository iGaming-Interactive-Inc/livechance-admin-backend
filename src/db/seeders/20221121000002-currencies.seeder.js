
'use strict'

export default ({
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('currencies', [
      {
        id: 1,
        name: 'Sweep Coin', // Updated name here
        code: 'SC',
        is_fiat: false,
        units: '{"cents":100}',
        network: '[]',
        primary: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        name: 'United States Dollar ',
        code: 'USD',
        is_fiat: true,
        units: '{"cents":100}',
        network: '[]',
        primary: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        name: 'Bitcoin',
        code: 'BTC',
        is_fiat: false,
        units: '{"bits":1000000}',
        network: '["bitcoin","bnb_smart_chain"]',
        primary: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        name: 'Ethereum',
        code: 'ETH',
        is_fiat: false,
        units: '{"gwei":1000000000}',
        network: '["ethereum","bnb_smart_chain"]',
        primary: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        name: 'Tether USD (Omni Layer)',
        code: 'USDT',
        is_fiat: false,
        units: '{"cents":100}',
        network: '["ethereum","bnb_smart_chain","solana","tron"]',
        primary: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 6,
        name: 'Gold Coin', // New entry similar to SweepCoin
        code: 'GC',
        is_fiat: false,
        units: '{"cents":100}',
        network: '[]',
        primary: false, // Likely not primary
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

   async down (queryInterface) {
    await queryInterface.bulkDelete('currencies', null, {})
  }
})
