'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('atomic_roulette_bets_settings', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      betId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'bet_id'
      },
      value: {
        type: DataTypes.STRING,
        allowNull: true
      },
      label: {
        type: DataTypes.STRING,
        allowNull: false
      },
      betDetails: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'bet_details'
      },
      betNumber: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'bet_number'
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
      userId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'user_id'
      },
      defaultBetAmount: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'default_bet_amount'
      },
      agreedToTnc: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        field: 'agreed_to_tnc'
      },
      lobbyName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'lobby_name'
      },
      lobbyDescription: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'lobby_description'
      },
      lobbyPassword: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'lobby_password'
      }
    }, { schema: 'public' })
  },

  async down (queryInterface) {
    await queryInterface.dropTable('atomic_roulette_bets_settings', { schema: 'public' })
  }
})
