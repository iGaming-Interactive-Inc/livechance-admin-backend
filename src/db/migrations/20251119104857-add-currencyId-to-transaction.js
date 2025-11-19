'use strict'

export async function up (queryInterface, Sequelize) {
  // Add new column: currency_id
  await queryInterface.addColumn(
    { tableName: 'transactions', schema: 'public' },
    'currency_id',
    {
      type: Sequelize.BIGINT,
      allowNull: true,
      references: {
        model: { tableName: 'currencies', schema: 'public' },
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
      comment: 'Currency in which the transaction amount is denominated'
    }
  )

  // Add index on currency_id
  await queryInterface.addIndex(
    { tableName: 'transactions', schema: 'public' },
    ['currency_id'],
    { name: 'transactions_currency_id_idx' }
  )
}

export async function down (queryInterface) {
  // Remove index
  await queryInterface.removeIndex(
    { tableName: 'transactions', schema: 'public' },
    'transactions_currency_id_idx'
  )

  // Drop the added column
  await queryInterface.removeColumn(
    { tableName: 'transactions', schema: 'public' },
    'currency_id'
  )
}
