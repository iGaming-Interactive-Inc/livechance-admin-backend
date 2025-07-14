'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('user_tokens', 'actioneeType', {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'actionee_type'
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn('user_tokens', 'actioneeType', {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'actionee_type'
    }, { schema: 'public' })
  }
})
