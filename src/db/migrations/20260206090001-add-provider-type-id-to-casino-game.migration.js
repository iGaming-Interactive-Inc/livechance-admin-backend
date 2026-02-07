'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      'casino_game',
      'provider_type_id',
      {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 5,
        field: 'provider_type_id'
      },
      { schema: 'public' }
    )
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn(
      'casino_game',
      'provider_type_id',
      {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 5,
        field: 'provider_type_id'
      },
      { schema: 'public' }
    )
  }
})
