'use strict'

import { USER_TYPES } from "../../libs/constants"

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('atomic_roulette_host_bets', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      actioneeType: {
        type: DataTypes.ENUM(...Object.values(USER_TYPES)),
        allowNull: false,
        field: 'actionee_type'
      },
      actioneeId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'actionee_id'
      },
      roundId: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'round_id'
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
      extraData: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'extra_data'
      },
    }, { schema: 'public' })

    // await queryInterface.addIndex('atomic_roulette_game_host_bets', ['result'], {
    //   name: 'index_roulette_game_host_bets_on_result'
    // })
  },

  async down (queryInterface) {
    await queryInterface.dropTable('atomic_roulette_game_host_bets', { schema: 'public' })
  }
})
