'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('ratings', {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      ratings: {
        type: DataTypes.ENUM('G', 'X', 'R'),
        allowNull: false
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
      },
      deleted_at: {
        type: DataTypes.DATE,
        allowNull: true
      }
    }, {
      schema: 'public'
    })
  },

  async down (queryInterface) {
    await queryInterface.dropTable('ratings', { schema: 'public' })
  }
}
