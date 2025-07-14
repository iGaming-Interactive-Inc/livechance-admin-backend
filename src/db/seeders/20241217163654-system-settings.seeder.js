'use strict'

module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert('system_settings', [
      {
        is_shutdown: false,
        site_name: 'https://staging.livechancecasino.com',
        app_url: 'https://staging.livechancecasino.com',
        reason: null,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {})
  },

  down: async (queryInterface, DataTypes) => {
    await queryInterface.bulkDelete('system_settings', null, {})
  }
}
