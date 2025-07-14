'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('host_wallet_transactions', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      transactionId: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'transaction_id'
      },
      sourceWalletId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'source_wallet_id'
      },
      targetWalletId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'target_wallet_id'
      },
      hostId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'hosts',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        field: 'host_id'
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        field: 'user_id'
      },
      amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        field: 'amount',
      },
      debitTransactionId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'debit_transaction_id'
      },
      transactionType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_type'
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      meetingId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'meeting_id'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'created_at'
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'updated_at'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('host_wallet_transactions', ['host_id'], {
      name: 'index_host_wallet_transaction_on_host_id'
    })
    await queryInterface.addIndex('host_wallet_transactions', ['user_id'], {
      name: 'index_host_wallet_transaction_on_user_id'
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('host_wallet_transactions', { schema: 'public' })
  }
})
