'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('feedbacks', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        field: 'user_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      feedbackText: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'feedback_text'
      },
      rating: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
          min: 1,
          max: 10
        }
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
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('feedbacks', { schema: 'public' })
  }
})
