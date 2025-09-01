'use strict';

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('live_stream_metadata', 'cost_to_enter', {
      type: DataTypes.DOUBLE,
      allowNull: true,
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn('live_stream_metadata', 'cost_to_enter')
  }
})
