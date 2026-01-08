'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.changeColumn('live_stream_metadata', 'stream_image_url', {
      type: DataTypes.TEXT,
      allowNull: true
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    // WARNING: This will fail if any existing values are longer than 255 chars
    await queryInterface.changeColumn('live_stream_metadata', 'stream_image_url', {
      type: DataTypes.STRING(255),
      allowNull: true
    }, { schema: 'public' })
  }
})
