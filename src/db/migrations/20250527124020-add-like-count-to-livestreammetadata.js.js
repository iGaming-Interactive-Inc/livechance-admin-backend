// migration file: add-like-dislike-count-to-livestreammetadata.js
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('live_stream_metadata', 'like_count', {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0
    })
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('live_stream_metadata', 'like_count')
  }
}
