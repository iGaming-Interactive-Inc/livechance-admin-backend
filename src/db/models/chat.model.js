'use strict'

export default (sequelize, DataTypes) => {
  const Chat = sequelize.define('Chat', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    actioneeId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    // hostId: {
    //   type: DataTypes.BIGINT,
    //   allowNull: true
    // },
    actioneeType: {
      type: DataTypes.STRING,
      allowNull: true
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
      defaultValue: false
    },
    containTip: {
      type: DataTypes.BOOLEAN,
      allowNull: true
    },
    isPrivate: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      field: 'is_private'
    },
    liveStreamId: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize,
    underscored: true,
    tableName: 'chat',
    schema: 'public',
    timestamps: true,
    indexes: [
      {
        name: 'index_chat_on_message',
        fields: [
          { name: 'message' }
        ]
      },
      // {
      //   name: 'index_chat_on_host_id',
      //   fields: [
      //     { name: 'host_id' }
      //   ]
      // }
    //   {
    //     name: 'index_chat_on_is_contain_offensive_word',
    //     fields: [
    //       { name: 'is_contain_offensive_word' }
    //     ]
    //   }
    ]
  })

  Chat.associate = models => {
    Chat.belongsTo(models.User, {
      foreignKey: 'actioneeId',
      as: 'user'
    })

    // Chat.belongsTo(models.Host, {
    //   foreignKey: 'hostId',
    //   as: 'host'
    // })
    Chat.belongsTo(models.LiveStreamMetadata, {
      foreignKey: 'liveStreamId',
      as: 'liveStreamMetadata'
    })
  }

  return Chat
}
