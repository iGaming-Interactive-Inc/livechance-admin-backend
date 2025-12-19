'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      { tableName: 'live_stream_metadata', schema: 'public' },
      'more_details',
      {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'more_details'
      }
    )
  },

  async down (queryInterface) {
    await queryInterface.removeColumn(
      { tableName: 'live_stream_metadata', schema: 'public' },
      'more_details'
    )
  }
})
