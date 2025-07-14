'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('offensive_words', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      word: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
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
    await queryInterface.dropTable('offensive_words', { schema: 'public' })
  }
})
