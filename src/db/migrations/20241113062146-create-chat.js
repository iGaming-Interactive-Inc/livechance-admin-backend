'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('chat', {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
      },
      actioneeId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'actionee_id'
      },
      hostId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'host_id'
      },
      actioneeType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'actionee_type'
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      status: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: '1-Active, 2-Edited, 3-Deleted'
      },
      isContainOffensiveWord: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'is_contain_offensive_word'
      },
      containTip: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'contain_tip'
      },
      isPrivate: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'is_private'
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
      liveStreamId: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: 'live_stream_metadata',
          key: 'meeting_id'
        },
        field: 'live_stream_id'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('chat', ['actionee_id'], {
      name: 'index_chat_on_actionee_id'
    })
    await queryInterface.addIndex('chat', ['host_id'], {
      name: 'index_chat_on_host_id'
    })

    // Uncomment if needed later
    // await queryInterface.addIndex('chat', ['isContainOffensiveWord'], {
    //   name: 'index_chat_on_is_contain_offensive_word'
    // });
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('chat', { schema: 'public' })
  }
})
