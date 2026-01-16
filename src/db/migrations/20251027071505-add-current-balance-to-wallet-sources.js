'use strict'

/**
 * Migration to add currentBalance column to wallet_sources table
 * This field tracks real-time balance after wins/losses for accurate redemption calculation
 */
export default {
  async up (queryInterface, DataTypes) {
    const transaction = await queryInterface.sequelize.transaction()

    try {
      // Add currentBalance column
      await queryInterface.addColumn(
        'wallet_sources',
        'current_balance',
        {
          type: DataTypes.DOUBLE,
          allowNull: false,
          defaultValue: 0.0,
          comment: 'DYNAMIC - Tracks actual remaining balance after wins/losses'
        },
        { transaction }
      )

      // Initialize currentBalance with initialAmount for all existing records
      // This ensures backward compatibility
      await queryInterface.sequelize.query(
        'UPDATE wallet_sources SET current_balance = initial_amount WHERE current_balance = 0',
        { transaction }
      )

      await transaction.commit()
      console.log('✅ Successfully added current_balance column to wallet_sources table')
    } catch (error) {
      await transaction.rollback()
      console.error('❌ Error adding current_balance column:', error)
      throw error
    }
  },

  async down (queryInterface, DataTypes) {
    const transaction = await queryInterface.sequelize.transaction()

    try {
      // Remove currentBalance column
      await queryInterface.removeColumn(
        'wallet_sources',
        'current_balance',
        { transaction }
      )

      await transaction.commit()
      console.log('✅ Successfully removed current_balance column from wallet_sources table')
    } catch (error) {
      await transaction.rollback()
      console.error('❌ Error removing current_balance column:', error)
      throw error
    }
  }
}
