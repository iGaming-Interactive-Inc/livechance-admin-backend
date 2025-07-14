'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('casino_transactions', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        primaryKey: true,
        allowNull: false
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
      currencyId: {
        allowNull: false,
        type: DataTypes.BIGINT,
        field: 'currency_id'
      },
      gameId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'game_id'
      },
      extraData: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'extra_data'
      },
      eventId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'event_id'
      },
      transactionType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_type'
      },
      transactionId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        field: 'transaction_id'
      },
      actionType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'action_type'
      },
      time: {
        type: DataTypes.BIGINT,
        allowNull: true
      },
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0
      },
      roundId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'round_id'
      },
      roundClosed: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        field: 'round_closed'
      },
      providerExtraData: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'provider_extra_data'
      },
      bonus: {
        type: DataTypes.JSONB,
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

    await queryInterface.addIndex('casino_transactions', ['transaction_id'], {
      name: 'index_casino_transactions_on_transaction_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('casino_transactions', { schema: 'public' })
  }
})
