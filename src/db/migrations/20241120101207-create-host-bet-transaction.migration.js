'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('host_bet_transactions', {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
      },
      actioneeId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'actionee_id'
      },
      actioneeType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'actionee_type'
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
      transactionType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_type'
      },
      betId: {
        allowNull: true,
        type: DataTypes.BIGINT,
        field: 'bet_id'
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
      transactionId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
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
      }
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('host_bet_transactions')
  }
})
