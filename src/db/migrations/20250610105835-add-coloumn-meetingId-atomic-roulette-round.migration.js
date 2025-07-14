'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('atomic_roulette_round_details', 'meeting_id', {
      type: DataTypes.STRING,
      allowNull: true
    })

    await queryInterface.addIndex('atomic_roulette_round_details', ['meeting_id'], {
      name: 'index_atomic_roulette_round_details_on_meeting_id'
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeIndex('atomic_roulette_round_details', 'index_atomic_roulette_round_details_on_meeting_id')
    await queryInterface.removeColumn('atomic_roulette_round_details', 'meeting_id')
  }
})
