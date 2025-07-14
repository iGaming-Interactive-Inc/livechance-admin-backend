'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('user_comments', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'user_id'
      },
      comments: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      commentType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'comment_type'
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      commentedBy: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'commented_by'
      },
      commentedById: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'commented_by_id'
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
    await queryInterface.dropTable('user_comments', { schema: 'public' })
  }
})
