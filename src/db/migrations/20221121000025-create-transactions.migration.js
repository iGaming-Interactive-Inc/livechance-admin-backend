'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('transactions', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      actioneeType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'actionee_type'
      },
      actioneeId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'actionee_id'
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
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      comments: {
        type: DataTypes.STRING,
        allowNull: true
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
      transactionType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_type'
      },
      debitTransactionId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'debit_transaction_id'
      },
      paymentMethod: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'payment_method'
      },
      isNonCashAmount: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'is_non_cash_amount'
      },
      gameId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: 'games',
          key: 'id'
        },
        field: 'game_id'
      },
      betId: {
        allowNull: true,
        type: DataTypes.INTEGER,
        field: 'bet_id'
      },
      coinPaymentTxnId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'coin_payment_txn_id'
      },
      transactionId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        field: 'transaction_id'
      },
      
    }, { schema: 'public' })

    await queryInterface.addIndex(
      'transactions',
      ['actionee_type', 'actionee_id'],
      {
        name: 'index_transactions_on_actionee_type_and_actionee_id'
      }
    )
    await queryInterface.addIndex('transactions', ['source_wallet_id'], {
      name: 'index_transactions_on_source_wallet_id'
    })
    await queryInterface.addIndex('transactions', ['target_wallet_id'], {
      name: 'index_transactions_on_target_wallet_id'
    })
    await queryInterface.addIndex('transactions', ['bet_id'], {
      name: 'index_transactions_on_bet_id'
    })
    await queryInterface.addIndex('transactions', ['transaction_type'], {
      name: 'index_transactions_on_transaction_type'
    })
    await queryInterface.addIndex('transactions', ['status'], {
      name: 'index_transactions_on_status'
    })
    await queryInterface.addIndex('transactions', ['game_id'], {
      name: 'index_transactions_on_game_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('transactions', { schema: 'public' })
  }
})
