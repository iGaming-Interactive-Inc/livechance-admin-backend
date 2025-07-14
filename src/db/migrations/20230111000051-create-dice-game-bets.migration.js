'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('dice_game_bets', {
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
      number: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'number'
      },
      winningNumber: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'winning_number'
      },
      rollOver: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'roll_over'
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
      gameId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: 'games',
          key: 'id'
        },
        field: 'game_id'
      },
      result: {
        allowNull: true,
        type: DataTypes.STRING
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
      sessionId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: true,
        field: 'session_id'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('dice_game_bets', ['result'], {
      name: 'index_dice_game_bets_on_result'
    })
  },
  async down (queryInterface) {
    await queryInterface.dropTable('dice_game_bets', { schema: 'public' })
  }
})
