'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('blackjack_game_bets', {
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
      playerHand: {
        type: DataTypes.JSONB,
        allowNull: false,
        field: 'player_hand'
      },
      dealerHand: {
        type: DataTypes.JSONB,
        allowNull: false,
        field: 'dealer_hand'
      },
      playersPoint: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'players_point'
      },
      dealersPoint: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'dealers_point'
      },
      playersAcePoint: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'players_ace_point'
      },
      dealersAcePoint: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'dealers_ace_point'
      },
      betAmount: {
        allowNull: false,
        type: DataTypes.DECIMAL(20, 8),
        field: 'bet_amount'
      },
      winningAmount: {
        allowNull: true,
        type: DataTypes.DECIMAL,
        field: 'winning_amount'
      },
      result: {
        allowNull: true,
        type: DataTypes.STRING
      },
      gameResult: {
        allowNull: true,
        type: DataTypes.STRING,
        field: 'game_result'
      },
      isDouble: {
        allowNull: false,
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_double'
      },
      isInsurance: {
        allowNull: false,
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_insurance'
      },
      insuranceBetAmount: {
        allowNull: true,
        type: DataTypes.DECIMAL,
        field: 'insurance_bet_amount'
      },
      insuranceResult: {
        allowNull: true,
        type: DataTypes.STRING,
        field: 'insurance_result'
      },
      insuranceWinAmount: {
        allowNull: true,
        type: DataTypes.DECIMAL,
        field: 'insurance_win_amount'
      },
      isSplit: {
        allowNull: false,
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_split'
      },
      currentHandIsSplit: {
        allowNull: false,
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'current_hand_is_split'
      },
      currencyId: {
        allowNull: false,
        type: DataTypes.BIGINT,
        field: 'currency_id'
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
      parentBetId: {
        allowNull: true,
        type: DataTypes.BIGINT,
        field: 'parent_bet_id'
      },
      roundId: {
        allowNull: true,
        type: DataTypes.UUID,
        field: 'round_id'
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
      sessionId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: true,
        field: 'session_id'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('blackjack_game_bets', ['user_id'], {
      name: 'index_blackjack_game_bets_on_user_id'
    })
    await queryInterface.addIndex('blackjack_game_bets', ['round_id'], {
      name: 'index_blackjack_game_bets_on_round_id'
    })
    await queryInterface.addIndex('blackjack_game_bets', ['result'], {
      name: 'index_blackjack_game_bets_on_result'
    })
  },
  async down (queryInterface) {
    await queryInterface.dropTable('blackjack_game_bets', { schema: 'public' })
  }
})
