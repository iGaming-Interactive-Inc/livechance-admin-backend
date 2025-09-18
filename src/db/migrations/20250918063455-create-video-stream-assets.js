'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('video_stream_assets', {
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
    }, { schema: 'public' })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('video_stream_assets', { schema: 'public' })
  }
}
