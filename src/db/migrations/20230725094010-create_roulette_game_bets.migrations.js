'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('roulette_game_bets', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      userId: {
        allowNull: false,
        type: DataTypes.BIGINT,
        field: 'user_id'
      },
      betDetails: {
        type: DataTypes.ARRAY(DataTypes.JSON),
        allowNull: true,
        field: 'bet_details'
      },
      betAmount: {
        allowNull: false,
        type: DataTypes.DECIMAL(20, 8),
        field: 'bet_amount'
      },
      winningNumber: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'winning_number'
      },
      winningAmount: {
        allowNull: true,
        type: DataTypes.DECIMAL,
        field: 'winning_amount'
      },
      result: {
        allowNull: true,
        type: DataTypes.STRING,
        field: 'result'
      },
      currencyId: {
        allowNull: false,
        type: DataTypes.BIGINT,
        field: 'currency_id'
      },
      currentGameSettings: {
        allowNull: false,
        type: DataTypes.STRING,
        field: 'current_game_settings'
      },
      clientSeed: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'client_seed'
      },
      serverSeed: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'server_seed'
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
      gameId: {
        allowNull: true,
        type: DataTypes.BIGINT,
        field: 'game_id'
      },
      sessionId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: true,
        field: 'session_id'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('roulette_game_bets', ['result'], {
      name: 'index_roulette_game_bets_on_result'
    })
  },

  async down (queryInterface) {
    await queryInterface.dropTable('roulette_game_bets', { schema: 'public' })
  }
})
