'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('recent_played_games', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'user_id'
      },
      customGameId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'custom_game_id'
      },
      casinoGameId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'casino_game_id'
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        fields: 'status'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'updated_at'
      }
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('recent_played_games', { schema: 'public' })
  }
})
