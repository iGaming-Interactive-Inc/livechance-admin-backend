'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('favourite_games', {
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
      gameId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'game_id'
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

    await queryInterface.addIndex('favourite_games', ['user_id'], {
      name: 'index_favourite_games_on_user_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('favourite_games', { schema: 'public' })
  }
})
