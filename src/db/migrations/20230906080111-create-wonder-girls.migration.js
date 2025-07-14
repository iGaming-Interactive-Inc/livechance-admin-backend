'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('wonder_girls', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      imageUrl: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'image_url'
      },
      name: {
        type: DataTypes.STRING,
        allowNull: true
      },
      enabled: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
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
    await queryInterface.dropTable('wonder_girls', { schema: 'public' })
  }
})
