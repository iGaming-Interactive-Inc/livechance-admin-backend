export default {
  async up (queryInterface, Sequelize) {
    // Drop the `host_id` column from the `chat` table
    await queryInterface.removeColumn(
      { tableName: 'chat', schema: 'public' },
      'host_id'
    )
  },

  async down (queryInterface, Sequelize) {
    // Re-add the `host_id` column in case of rollback
    await queryInterface.addColumn(
      { tableName: 'chat', schema: 'public' },
      'host_id',
      {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: { tableName: 'users', schema: 'public' },
          key: 'id'
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
      }
    )
  }
}
