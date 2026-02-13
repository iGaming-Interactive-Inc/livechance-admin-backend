'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      'users',
      'whitelisted',
      {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      { schema: 'public' }
    )
  },
  async down (queryInterface) {
    await queryInterface.removeColumn('users', 'whitelisted', { schema: 'public' })
  }
})
