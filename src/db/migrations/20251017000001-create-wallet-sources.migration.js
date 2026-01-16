'use strict'

export async function up (queryInterface, Sequelize) {
  await queryInterface.createTable(
    { tableName: 'wallet_sources', schema: 'public' },
    {
      id: {
        autoIncrement: true,
        type: Sequelize.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      user_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: {
          model: { tableName: 'users', schema: 'public' },
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      wallet_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: {
          model: { tableName: 'wallets', schema: 'public' },
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      source_type: {
        type: Sequelize.STRING,
        allowNull: false,
        comment: 'deposit, welcome, cashback, festive, referral'
      },
      initial_amount: {
        type: Sequelize.DOUBLE,
        allowNull: false,
        defaultValue: 0.0
      },
      turnaround_multiplier: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: '1x for deposit, 1x for welcome/festive, 5x for cashback'
      },
      required_playthrough: {
        type: Sequelize.DOUBLE,
        allowNull: false,
        defaultValue: 0.0,
        comment: 'initial_amount * turnaround_multiplier'
      },
      completed_playthrough: {
        type: Sequelize.DOUBLE,
        allowNull: false,
        defaultValue: 0.0
      },
      redeemable_amount: {
        type: Sequelize.DOUBLE,
        allowNull: false,
        defaultValue: 0.0
      },
      status: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'active',
        comment: 'active, completed, redeemed, expired'
      },
      bonus_id: {
        type: Sequelize.BIGINT,
        allowNull: true,
        references: {
          model: { tableName: 'bonus', schema: 'public' },
          key: 'id'
        }
      },
      transaction_id: {
        type: Sequelize.UUID,
        allowNull: true
      },
      expires_at: {
        type: Sequelize.DATE,
        allowNull: true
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
    { tableName: 'wallet_sources', schema: 'public' },
    ['user_id'],
    { name: 'index_wallet_sources_on_user_id' }
  )

  await queryInterface.addIndex(
    { tableName: 'wallet_sources', schema: 'public' },
    ['wallet_id'],
    { name: 'index_wallet_sources_on_wallet_id' }
  )

  await queryInterface.addIndex(
    { tableName: 'wallet_sources', schema: 'public' },
    ['status'],
    { name: 'index_wallet_sources_on_status' }
  )

  await queryInterface.addIndex(
    { tableName: 'wallet_sources', schema: 'public' },
    ['source_type'],
    { name: 'index_wallet_sources_on_source_type' }
  )

  await queryInterface.addIndex(
    { tableName: 'wallet_sources', schema: 'public' },
    ['user_id', 'status'],
    { name: 'index_wallet_sources_on_user_id_and_status' }
  )
}

export async function down (queryInterface) {
  await queryInterface.dropTable({ tableName: 'wallet_sources', schema: 'public' })
}
