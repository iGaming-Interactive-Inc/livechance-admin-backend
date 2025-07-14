'use strict'

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.changeColumn('live_stream_metadata', 'meeting_id', {
      type: Sequelize.STRING,
      allowNull: true
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.changeColumn('live_stream_metadata', 'meeting_id', {
      type: Sequelize.STRING,
      allowNull: false
    })
  }
}
