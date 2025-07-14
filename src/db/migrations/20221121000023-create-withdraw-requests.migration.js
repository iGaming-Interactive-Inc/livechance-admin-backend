'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('withdraw_requests', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'user_id'
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: 'pending'
      },
      name: {
        type: DataTypes.STRING,
        allowNull: true
      },
      accountNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'account_number'
      },
      accountType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'account_type'
      },
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: true
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'phone_number'
      },
      transactionId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_id'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'updated_at'
      },
      actionableType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'actionable_type'
      },
      actionableId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'actionable_id'
      },
      actionedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'actioned_at'
      },
      walletAddress: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'wallet_address'
      },
      walletId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'wallets',
          key: 'id'
        },
        field: 'wallet_id'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex(
      'withdraw_requests',
      ['actionable_type', 'actionable_id'],
      {
        name: 'index_withdraw_requests_on_actionable_type_and_actionable_id'
      }
    )
    await queryInterface.addIndex('withdraw_requests', ['user_id'], {
      name: 'index_withdraw_requests_on_user_id'
    })
    await queryInterface.addIndex('withdraw_requests', ['wallet_id'], {
      name: 'index_withdraw_requests_on_wallet_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('withdraw_requests', { schema: 'public' })
  }
})
