'use strict'

export async function up (queryInterface, Sequelize) {
  await queryInterface.createTable(
    { tableName: 'referral_commissions', schema: 'public' },
    {
      id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
      },
      referrer_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: {
          model: { tableName: 'users', schema: 'public' },
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        comment: 'User who referred another player'
      },
      referred_user_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: {
          model: { tableName: 'users', schema: 'public' },
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        comment: 'User who was referred'
      },
      wallet_source_id: {
        type: Sequelize.BIGINT,
        allowNull: true,
        references: {
          model: { tableName: 'wallet_sources', schema: 'public' },
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
        comment: 'Reference to wallet source (bonus or cashback source)'
      },
      commission_type: {
        type: Sequelize.STRING,
        allowNull: false,
        comment: 'Type of commission: deposit, wager, bonus, cashback, etc.'
      },
      commission_percentage: {
        type: Sequelize.DOUBLE,
        allowNull: false,
        defaultValue: 0.0,
        comment: 'Percentage applied to the eligible transaction amount'
      },
      commission_amount: {
        type: Sequelize.DOUBLE,
        allowNull: false,
        defaultValue: 0.0,
        comment: 'Final calculated commission amount in SC'
      },
      transaction_id: {
        type: Sequelize.UUID,
        allowNull: true,
        comment: 'Optional reference to a related transaction'
      },
      status: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'pending',
        comment: 'Status: pending, credited, cancelled'
      },
      credited_at: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'Timestamp when the commission was actually credited'
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    }
  )

  // Add indexes
  await queryInterface.addIndex(
    { tableName: 'referral_commissions', schema: 'public' },
    ['referrer_id'],
    { name: 'referral_commissions_referrer_id_idx' }
  )

  await queryInterface.addIndex(
    { tableName: 'referral_commissions', schema: 'public' },
    ['referred_user_id'],
    { name: 'referral_commissions_referred_user_id_idx' }
  )

  await queryInterface.addIndex(
    { tableName: 'referral_commissions', schema: 'public' },
    ['wallet_source_id'],
    { name: 'referral_commissions_wallet_source_id_idx' }
  )

  await queryInterface.addIndex(
    { tableName: 'referral_commissions', schema: 'public' },
    ['status'],
    { name: 'referral_commissions_status_idx' }
  )

  await queryInterface.addIndex(
    { tableName: 'referral_commissions', schema: 'public' },
    ['referrer_id', 'status'],
    { name: 'referral_commissions_referrer_id_status_idx' }
  )
}

export async function down (queryInterface) {
  await queryInterface.dropTable({ tableName: 'referral_commissions', schema: 'public' })
}
