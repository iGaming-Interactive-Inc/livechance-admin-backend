'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('atomic_roulette_player_bet_settings', {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'user_id'
      },
      maxSpins: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'max_spins'
      },
      defaultBet: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'default_bet'
      },
      defaultBetAmount: {
        type: DataTypes.JSONB,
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
    }, {
      schema: 'public'
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('atomic_roulette_player_bet_settings', { schema: 'public' })
  }
}
