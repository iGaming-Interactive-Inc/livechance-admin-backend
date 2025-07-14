'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('announcements', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: false
      },
      isPinned: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'is_pinned'
      },
      createdBy: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'created_by'
      },
      updatedBy: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'updated_by'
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
  async down (queryInterface) {
    await queryInterface.dropTable('announcements', { schema: 'public' })
  }
})
