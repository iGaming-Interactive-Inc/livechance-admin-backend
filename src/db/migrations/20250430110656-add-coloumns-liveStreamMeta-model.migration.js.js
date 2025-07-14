'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'description',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )

    await queryInterface.addColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'host_name',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )

    await queryInterface.addColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'password',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )

    await queryInterface.addColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'stream_image_url',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'description',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )

    await queryInterface.removeColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'host_name',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )
    await queryInterface.removeColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'password',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )

    await queryInterface.removeColumn(
      { schema: 'public', tableName: 'live_stream_metadata' },
      'stream_image_url',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )
  }
})
