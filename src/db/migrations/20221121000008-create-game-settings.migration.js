'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('game_settings', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      gameId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'game_id'
      },
      minBet: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {},
        field: 'min_bet'
      },
      maxBet: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {},
        field: 'max_bet'
      },
      maxProfit: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {},
        field: 'max_profit'
      },
      houseEdge: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 4.0,
        field: 'house_edge'
      },
      minOdds: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 1.0,
        field: 'min_odds'
      },
      maxOdds: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 20.0,
        field: 'max_odds'
      },
      minAutoRate: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 1.01,
        field: 'min_auto_rate'
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'is_active'
      },
      maintenanceMode: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'maintenance_mode'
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
    await queryInterface.dropTable('game_settings', { schema: 'public' })
  }
})
