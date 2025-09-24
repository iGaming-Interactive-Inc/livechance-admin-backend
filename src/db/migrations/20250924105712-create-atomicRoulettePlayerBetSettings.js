'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('atomic_roulette_player_bet_settings', {
      id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
      },
      bet_id: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'bet_id'
      },
      userId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'user_id'
      },
      max_spins: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'max_spins'
      },
      default_bet: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'default_bet'
      },
      default_amount: {
        type: DataTypes.DECIMAL(20, 8),
        allowNull: true,
        field: 'default_bet_amount'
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
    await queryInterface.dropTable('atomic_roulette_player_bet_settings', { schema: 'public' })
  }
}
