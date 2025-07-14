'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('crash_game_round_details', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      roundId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'round_id'
      },
      crashRate: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'crash_rate'
      },
      roundState: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'round_state'
      },
      roundHash: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'round_hash'
      },
      roundSignature: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'round_signature'
      },
      currentGameSettings: {
        allowNull: false,
        type: DataTypes.STRING,
        field: 'current_game_settings'
      },
      onHoldAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'on_hold_at'
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE,
        field: 'created_at'
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE,
        field: 'updated_at'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('crash_game_round_details', ['round_id'], {
      name: 'index_crash_game_round_details_on_round_id'
    })
    await queryInterface.addIndex('crash_game_round_details', ['round_state'], {
      name: 'index_crash_game_round_details_on_round_state'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('crash_game_round_details', { schema: 'public' })
  }
})
