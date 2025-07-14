'use strict'

module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable('system_settings', {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      isShutdown: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'is_shutdown'
      },
      siteName: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: false,
        field: 'site_name'
      },
      appUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: false,
        field: 'app_url'
      },
      reason: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'reason'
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
    })
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('system_settings')
  }
}
