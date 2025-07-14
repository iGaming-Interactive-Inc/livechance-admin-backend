'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('game_settings', 'tip_house_edge', {
      type: DataTypes.DOUBLE,
      allowNull: true
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn('game_settings', 'tip_house_edge', {
      type: DataTypes.DOUBLE,
      allowNull: true
    }, { schema: 'public' })
  }
})
