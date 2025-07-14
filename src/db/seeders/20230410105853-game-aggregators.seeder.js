'use strict'

export default ({
  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('game_aggregators', [
      {
        id: 1,
        name: 'St8',
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('game_aggregators', null, {})
  }
})
