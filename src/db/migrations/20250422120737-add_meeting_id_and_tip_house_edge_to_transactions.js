'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn(
      { schema: 'public', tableName: 'transactions' },
      'meeting_id',
      {
        type: DataTypes.STRING,
        allowNull: true
      }
    )

    await queryInterface.addColumn(
      { schema: 'public', tableName: 'transactions' },
      'tip_house_edge',
      {
        type: DataTypes.DOUBLE,
        allowNull: true
      }
    )
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn(
      { schema: 'public', tableName: 'transactions' },
      'meeting_id'
    )

    await queryInterface.removeColumn(
      { schema: 'public', tableName: 'transactions' },
      'tip_house_edge'
    )
  }
}
