'use strict'

export default ({
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up(queryInterface) {
    await queryInterface.bulkInsert('currencies', [
      {
        id: 1,
        name: 'Sweep Coin',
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
        name: 'Gold Coin',
        code: 'GC',
        is_fiat: false,
        units: '{"cents":100}',
        network: '[]',
        primary: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        name: 'United States Dollar',
        code: 'USD',
        is_fiat: true,
        units: '{"cents":100}',
        network: '[]',
        primary: false,
        created_at: new Date(),
        updated_at: new Date()
      },
    ])
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('currencies', {
      code: ['SC', 'GC', 'USD']
    })
  }
})
