'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      'live_stream_metadata',
      'active_game_id',
      {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: null
      },
      { schema: 'public' }
    )
  },
  async down (queryInterface) {
    await queryInterface.removeColumn('live_stream_metadata', 'active_game_id', { schema: 'public' })
  }
})
