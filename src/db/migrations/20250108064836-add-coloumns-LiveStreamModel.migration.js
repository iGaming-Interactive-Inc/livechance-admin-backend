'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      'live_stream_metadata',
      'default_stream_url',
      {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'default_stream_url'
      },
      { schema: 'public' }
    )

    await queryInterface.addColumn(
      'live_stream_metadata',
      'is_live_stream_active',
      {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'is_live_stream_active'
      },
      { schema: 'public' }
    )
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn(
      'live_stream_metadata',
      'default_stream_url',
      {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'default_stream_url'
      },
      { schema: 'public' }
    )

    await queryInterface.removeColumn(
      'live_stream_metadata',
      'is_live_stream_active',
      {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'is_live_stream_active'
      },
      { schema: 'public' }
    )
  }
})
