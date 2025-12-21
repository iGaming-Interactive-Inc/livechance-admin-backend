'use strict';

/**
 * Migration: Alter stream_image_url column to TEXT in live_stream_metadata
 */

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.changeColumn('live_stream_metadata', 'stream_image_url', {
      type: Sequelize.TEXT,
      allowNull: true
    })
  },

  down: async (queryInterface, Sequelize) => {
    // WARNING: This will fail if any existing values are longer than 255 chars
    return queryInterface.changeColumn('live_stream_metadata', 'stream_image_url', {
      type: Sequelize.STRING(255),
      allowNull: true
    })
  }
}
