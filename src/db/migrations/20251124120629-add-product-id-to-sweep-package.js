'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      { tableName: 'sweep_package', schema: 'public' },
      'product_id',
      {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'product_id'
      }
    )
  },

  async down (queryInterface) {
    await queryInterface.removeColumn(
      { tableName: 'sweep_package', schema: 'public' },
      'product_id'
    )
  }
})
