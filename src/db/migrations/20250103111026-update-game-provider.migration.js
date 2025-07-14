'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('game_providers', 'country', {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'country'
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn('game_providers', 'country', {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'country'
    }, { schema: 'public' })
  }
})
