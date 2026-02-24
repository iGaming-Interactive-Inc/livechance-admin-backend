'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('ibankroll_casino_logs', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      kafkaTopic: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'kafka_topic'
      },
      kafkaKey: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'kafka_key'
      },
      payload: {
        type: DataTypes.JSONB,
        allowNull: false
      },
      betId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'bet_id'
      },
      ibankrollId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'ibankroll_id'
      },
      userId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'user_id'
      },
      username: {
        type: DataTypes.STRING,
        allowNull: true
      },
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: true
      },
      payout: {
        type: DataTypes.DOUBLE,
        allowNull: true
      },
      currency: {
        type: DataTypes.STRING,
        allowNull: true
      },
      betPlacedUnixTimestamp: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'bet_placed_unix_timestamp'
      },
      gameName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'game_name'
      },
      provider: {
        type: DataTypes.STRING,
        allowNull: true
      },
      type: {
        type: DataTypes.STRING,
        allowNull: true
      },
      active: {
        type: DataTypes.BOOLEAN,
        allowNull: true
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      edge: {
        type: DataTypes.DOUBLE,
        allowNull: true
      },
      providerType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'provider_type'
      },
      balanceBefore: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'balance_before'
      },
      balanceAfter: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'balance_after'
      },
      metadata: {
        type: DataTypes.JSONB,
        allowNull: true
      },
      whitelisted: {
        type: DataTypes.BOOLEAN,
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
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('ibankroll_casino_logs', ['user_id'], {
      name: 'index_ibankroll_casino_logs_on_user_id'
    })
    await queryInterface.addIndex('ibankroll_casino_logs', ['bet_id'], {
      name: 'index_ibankroll_casino_logs_on_bet_id'
    })
    await queryInterface.addIndex('ibankroll_casino_logs', ['status'], {
      name: 'index_ibankroll_casino_logs_on_status'
    })
    await queryInterface.addIndex('ibankroll_casino_logs', ['type'], {
      name: 'index_ibankroll_casino_logs_on_type'
    })
    await queryInterface.addIndex('ibankroll_casino_logs', ['provider'], {
      name: 'index_ibankroll_casino_logs_on_provider'
    })
    await queryInterface.addIndex('ibankroll_casino_logs', ['currency'], {
      name: 'index_ibankroll_casino_logs_on_currency'
    })
    await queryInterface.addIndex('ibankroll_casino_logs', ['created_at'], {
      name: 'index_ibankroll_casino_logs_on_created_at'
    })

    await queryInterface.createTable('ibankroll_transaction_logs', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      kafkaTopic: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'kafka_topic'
      },
      kafkaKey: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'kafka_key'
      },
      payload: {
        type: DataTypes.JSONB,
        allowNull: false
      },
      transactionId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_id'
      },
      messageId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'message_id'
      },
      userId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'user_id'
      },
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: true
      },
      currency: {
        type: DataTypes.STRING,
        allowNull: true
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      type: {
        type: DataTypes.STRING,
        allowNull: true
      },
      transactionUnixTimestamp: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'transaction_unix_timestamp'
      },
      processedAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'processed_amount'
      },
      processedCurrency: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'processed_currency'
      },
      paymentMethod: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'payment_method'
      },
      paymentProvider: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'payment_provider'
      },
      metadata: {
        type: DataTypes.JSONB,
        allowNull: true
      },
      whitelisted: {
        type: DataTypes.BOOLEAN,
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
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('ibankroll_transaction_logs', ['user_id'], {
      name: 'index_ibankroll_transaction_logs_on_user_id'
    })
    await queryInterface.addIndex('ibankroll_transaction_logs', ['transaction_id'], {
      name: 'index_ibankroll_transaction_logs_on_transaction_id'
    })
    await queryInterface.addIndex('ibankroll_transaction_logs', ['status'], {
      name: 'index_ibankroll_transaction_logs_on_status'
    })
    await queryInterface.addIndex('ibankroll_transaction_logs', ['type'], {
      name: 'index_ibankroll_transaction_logs_on_type'
    })
    await queryInterface.addIndex('ibankroll_transaction_logs', ['currency'], {
      name: 'index_ibankroll_transaction_logs_on_currency'
    })
    await queryInterface.addIndex('ibankroll_transaction_logs', ['created_at'], {
      name: 'index_ibankroll_transaction_logs_on_created_at'
    })
  },

  async down (queryInterface) {
    await queryInterface.dropTable('ibankroll_transaction_logs', { schema: 'public' })
    await queryInterface.dropTable('ibankroll_casino_logs', { schema: 'public' })
  }
})
