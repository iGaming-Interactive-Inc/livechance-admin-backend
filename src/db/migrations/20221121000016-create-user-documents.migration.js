'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('user_documents', {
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
      documentUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'document_url'
      },
      documentName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'document_name'
      },
      isVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        field: 'is_verified'
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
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
      reason: {
        type: DataTypes.TEXT,
        allowNull: true
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('user_documents', ['user_id'], {
      name: 'index_user_documents_on_user_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('user_documents', { schema: 'public' })
  }
})
