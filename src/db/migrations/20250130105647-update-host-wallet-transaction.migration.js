'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('host_wallet_transactions', 'tip_house_edge', {
      type: DataTypes.DOUBLE,
      allowNull: true
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn('host_wallet_transactions', 'tip_house_edge', {
      type: DataTypes.DOUBLE,
      allowNull: true
    }, { schema: 'public' })
  }
})
