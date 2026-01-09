'use strict'

// Migration: Create restricted_words table for chat moderation
export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('restricted_words', {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      word: {
        type: DataTypes.STRING,
        allowNull: false
      },
      category: {
        type: DataTypes.STRING,
        allowNull: true,
        comment: 'abuse, sexual, political, etc.'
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
    await queryInterface.dropTable('restricted_words', { schema: 'public' })
  }
})
