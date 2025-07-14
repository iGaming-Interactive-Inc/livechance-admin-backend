'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      'hosts',
      'bet_count',
      {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        field: 'bet_count'
      },
      { schema: 'public' }
    )
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn(
      'hosts',
      'bet_count',
      {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        field: 'bet_count'
      },
      { schema: 'public' }
    )
  }
})
