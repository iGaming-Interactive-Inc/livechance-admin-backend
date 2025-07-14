'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('currencies', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: true
      },
      code: {
        type: DataTypes.STRING,
        allowNull: true
      },
      primary: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
      },
      exchangeRate: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        field: 'exchange_rate'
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
      },
      isFiat: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        field: 'is_fiat'
      },
      units: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {}
      },
      network: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {}
      }
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('currencies', { schema: 'public' })
  }
})
