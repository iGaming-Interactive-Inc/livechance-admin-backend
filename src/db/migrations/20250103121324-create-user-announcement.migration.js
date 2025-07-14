'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('user_announcements', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      announcementId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'announcement_id'
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'user_id'
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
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
  async down (queryInterface) {
    await queryInterface.dropTable('user_announcements', { schema: 'public' })
  }
})
