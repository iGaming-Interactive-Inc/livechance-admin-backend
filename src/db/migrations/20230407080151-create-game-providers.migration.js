'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('game_providers', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      code: {
        type: DataTypes.STRING,
        allowNull: true
      },
      restrictedTerritories: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'restricted_territories'
      },
      gameAggregatorId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'game_aggregator_id'
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      logo: {
        type: DataTypes.STRING,
        allowNull: true
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      sortOrder: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'sort_order'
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
    await queryInterface.dropTable('game_providers', { schema: 'public' })
  }
})
