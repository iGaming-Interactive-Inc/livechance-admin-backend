'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('payment_transactions', {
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
      actioneeIp: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'actionee_ip'
      },
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0
      },
      convertedAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'converted_amount'
      },
      sourceWalletId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'source_wallet_id'
      },
      targetWalletId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'target_wallet_id'
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      paymentMethod: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'payment_method'
      },
      paymentGateway: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'payment_gateway'
      },
      transactionId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        field: 'transaction_id'
      },
      transactionType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_type'
      },
      transactionDateTime: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_date_time'
      },
      currencyId: {
        allowNull: false,
        type: DataTypes.BIGINT,
        field: 'currency_id'
      },
      isSuccess: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_success'
      },
      accountType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'account_type'
      },
      accountNum: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'account_num'
      },
      moreDetails: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'more_details'
      },
      paymentGatewayTxnId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'payment_gateway_txn_id'
      },
      comments: {
        type: DataTypes.STRING,
        allowNull: true
      },
      primaryWalletId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'primary_wallet_id'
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
      chargeCurrency: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'charge_currency'
      },
      receivedCurrency: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'received_currency'
      },
      chargedAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'charged_amount'
      },
      receivedAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'received_amount'
      },
      network: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'network'
      }
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('payment_transactions', { schema: 'public' })
  }
})
