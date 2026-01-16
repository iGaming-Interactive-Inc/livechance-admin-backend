export default {
  async up (queryInterface, Sequelize) {
    // Rename the column
    await queryInterface.renameColumn(
      { tableName: 'live_stream_metadata', schema: 'public' },
      'host_id',
      'user_id'
    )

    // Add foreign key constraint to users.id
    await queryInterface.addConstraint(
      { tableName: 'live_stream_metadata', schema: 'public' },
      {
        fields: ['user_id'],
        type: 'foreign key',
        name: 'fk_live_stream_metadata_user_id',
        references: {
          table: { tableName: 'users', schema: 'public' },
          field: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      }
    )
  },

  async down (queryInterface, Sequelize) {
    // Remove foreign key constraint
    await queryInterface.removeConstraint(
      { tableName: 'live_stream_metadata', schema: 'public' },
      'fk_live_stream_metadata_user_id'
    )

    // Rename the column back
    await queryInterface.renameColumn(
      { tableName: 'live_stream_metadata', schema: 'public' },
      'user_id',
      'host_id'
    )
  }
}
