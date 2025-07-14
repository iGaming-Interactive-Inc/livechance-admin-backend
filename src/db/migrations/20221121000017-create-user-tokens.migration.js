'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('user_tokens', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      token: {
        type: DataTypes.STRING,
        allowNull: true
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'user_id'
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
      tokenType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'token_type'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('user_tokens', ['user_id'], {
      name: 'index_user_tokens_on_user_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('user_tokens', { schema: 'public' })
  }
})
