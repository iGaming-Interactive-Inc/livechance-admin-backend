'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('game_category', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        primaryKey: true,
        allowNull: false
      },
      gameCategory: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'game_category'
      },
      type: {
        type: DataTypes.STRING,
        allowNull: true
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      image: {
        type: DataTypes.STRING,
        allowNull: true
      },
      isVisible: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'is_visible'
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
    await queryInterface.dropTable('game_category', { schema: 'public' })
  }
})
