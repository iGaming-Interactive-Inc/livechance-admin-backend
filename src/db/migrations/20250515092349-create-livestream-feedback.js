'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('live_stream_feedbacks', {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      user_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: {
            tableName: 'users',
            schema: 'public'
          },
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      live_stream_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: {
            tableName: 'live_stream_metadata',
            schema: 'public'
          },
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      is_like: {
        // true = like, false = dislike, null = no action yet
        type: DataTypes.BOOLEAN,
        allowNull: true
      },
      report: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
      }
    }, {
      schema: 'public'
    })
  },

  async down (queryInterface) {
    await queryInterface.dropTable('live_stream_feedbacks', { schema: 'public' })
  }
}
