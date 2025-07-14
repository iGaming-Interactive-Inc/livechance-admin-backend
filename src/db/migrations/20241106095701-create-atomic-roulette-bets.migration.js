'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('atomic_roulette_bets', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'user_id'
      },
      gameId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'games',
          key: 'id'
        },
        field: 'game_id'
      },
      roundId: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'round_id'
      },
      betDetails: {
        type: DataTypes.ARRAY(DataTypes.JSON),
        allowNull: false,
        field: 'bet_details'
      },
      betAmount: {
        type: DataTypes.DECIMAL(20, 8),
        allowNull: false,
        field: 'bet_amount'
      },
      winningNumber: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'winning_number'
      },
      winningAmount: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        field: 'winning_amount'
      },
      result: {
        type: DataTypes.STRING,
        allowNull: true
      },
      currencyId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'currencies',
          key: 'id'
        },
        field: 'currency_id'
      },
      currentGameSettings: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'current_game_settings'
      },
      betType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'bet_type',
        comment: 'USER_BET, HOST_BET, USER_BET_ON_HOST_BOARD'
      },
      extraData: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'extra_data'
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
      meetingId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'meeting_id'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('atomic_roulette_bets', ['user_id'], {
      name: 'index_atomic_roulette_bets_on_user_id'
    })
    await queryInterface.addIndex('atomic_roulette_bets', ['result'], {
      name: 'index_atomic_roulette_bets_on_result'
    })
    await queryInterface.addIndex('atomic_roulette_bets', ['round_id'], {
      name: 'index_atomic_roulette_bets_on_round_id'
    })
    await queryInterface.addIndex('atomic_roulette_bets', ['bet_type'], {
      name: 'index_atomic_roulette_bets_on_bet_type'
    })
  },

  async down (queryInterface) {
    await queryInterface.dropTable('atomic_roulette_bets', { schema: 'public' })
  }
})
