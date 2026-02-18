'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      'system_settings',
      'payout_release_method',
      {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'MANUAL'
      },
      { schema: 'public' }
    )
  },
  async down (queryInterface) {
    await queryInterface.removeColumn('system_settings', 'payout_release_method', { schema: 'public' })
  }
})
