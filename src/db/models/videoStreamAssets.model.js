'use strict'

export default (sequelize, DataTypes) => {
  const VideoStreamAssets = sequelize.define('VideoStreamAssets', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    videoStreamId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'video_stream_id'
    },
    streamName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'stream_name'
    },
    streamingUrl: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'streaming_url'
    },
    cloudFrontUrl: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'cloudfront_url'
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
  }, {
    sequelize,
    underscored: true,
    tableName: 'video_stream_assets',
    schema: 'public',
    timestamps: true
  })

  VideoStreamAssets.associate = (models) => {
    VideoStreamAssets.belongsTo(models.LiveStreamMetadata, { foreignKey: 'videoStreamId' })
  }

  return VideoStreamAssets
}
