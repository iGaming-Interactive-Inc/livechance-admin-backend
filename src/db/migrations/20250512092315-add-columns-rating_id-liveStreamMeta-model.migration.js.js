'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      { tableName: 'live_stream_metadata', schema: 'public' },
      'rating_id',
      {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: {
            tableName: 'ratings',
            schema: 'public'
          },
          key: 'id'
        },
        onDelete: 'SET NULL',
        field: 'rating_id'
      }
    )
  },

  async down (queryInterface) {
    await queryInterface.removeColumn(
      { tableName: 'live_stream_metadata', schema: 'public' },
      'rating_id'
    )
  }
}
