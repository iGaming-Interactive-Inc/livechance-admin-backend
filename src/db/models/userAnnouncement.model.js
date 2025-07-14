'use strict'

export default (sequelize, DataTypes) => {
  const UserAnnouncement = sequelize.define('UserAnnouncement', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    announcementId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    status: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  }, {
    sequelize,
    underscored: true,
    tableName: 'user_announcements',
    schema: 'public',
    timestamps: true
  })

  UserAnnouncement.associate = models => {
    UserAnnouncement.belongsTo(models.Announcement, {
      foreignKey: 'announcementId',
      as: 'announcement'
    })
  }

  return UserAnnouncement
}
