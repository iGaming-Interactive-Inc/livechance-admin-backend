'use strict';

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('users', 'customer_id', {
      type: DataTypes.STRING,
      allowNull: true,
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn('users', 'customer_id')
  }
})
