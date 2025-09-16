'use strict';

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('atomic_roulette_bets', 'host_id', {
      type: DataTypes.DOUBLE,
      allowNull: true,
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn('atomic_roulette_bets', 'host_id')
  }
})
