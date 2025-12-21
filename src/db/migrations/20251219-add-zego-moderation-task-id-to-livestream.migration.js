'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'zego_moderation_task_id',
      {
        type: DataTypes.STRING,
        allowNull: true,
        comment: 'ZEGOCLOUD moderation task ID for this stream'
      }
    )

    // Create index for faster lookups
    await queryInterface.addIndex(
      { schema: 'public', tableName: 'live_stream_metadata' },
      ['zego_moderation_task_id'],
      {
        name: 'index_live_stream_metadata_on_zego_task_id'
      }
    )
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeIndex(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'index_live_stream_metadata_on_zego_task_id'
    )

    await queryInterface.removeColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'zego_moderation_task_id'
    )
  }
}
