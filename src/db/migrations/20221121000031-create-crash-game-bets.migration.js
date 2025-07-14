'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('crash_game_bets', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        field: 'user_id'
      },
      roundId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'round_id'
      },
      autoRate: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'auto_rate'
      },
      escapeRate: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'escape_rate'
      },
      betAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'bet_amount'
      },
      winningAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'winning_amount'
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
      result: {
        type: DataTypes.STRING,
        allowNull: true
      },
      currencyId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: 'currencies',
          key: 'id'
        },
        field: 'currency_id'
      },
      sessionId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: true,
        field: 'session_id'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('crash_game_bets', ['currency_id'], {
      name: 'index_crash_game_bets_on_currency_id'
    })
    await queryInterface.addIndex('crash_game_bets', ['user_id'], {
      name: 'index_crash_game_bets_on_user_id'
    })
    await queryInterface.addIndex('crash_game_bets', ['round_id'], {
      name: 'index_crash_game_bets_on_round_id'
    })
    await queryInterface.addIndex('crash_game_bets', ['result'], {
      name: 'index_crash_game_bets_on_result'
    })
  },
  async down (queryInterface) {
    await queryInterface.dropTable('crash_game_bets', { schema: 'public' })
  }
})
