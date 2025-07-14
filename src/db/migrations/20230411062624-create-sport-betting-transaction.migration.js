'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('sport_betting_transactions', {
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
        type: DataTypes.STRING,
        allowNull: true,
        field: 'extra_data'
      },
      eventId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'event_id'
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
      transactionType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_type'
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
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('sport_betting_transactions', { schema: 'public' })
  }
})
