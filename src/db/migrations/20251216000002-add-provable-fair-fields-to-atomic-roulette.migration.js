'use strict'

/**
 * Migration to add provable fairness fields to atomic_roulette_bets and atomic_roulette_round_details
 * This enables IbankRoll integration compliance
 */
export default ({
  async up (queryInterface, DataTypes) {
    // Add client_seed and server_seed to atomic_roulette_bets
    await queryInterface.addColumn('atomic_roulette_bets', 'client_seed', {
      type: DataTypes.STRING,
      allowNull: true,
      comment: 'Client seed for provable fairness - provided by player'
    })

    await queryInterface.addColumn('atomic_roulette_bets', 'server_seed', {
      type: DataTypes.STRING,
      allowNull: true,
      comment: 'Server seed for provable fairness - revealed after round ends'
    })

    await queryInterface.addColumn('atomic_roulette_bets', 'nonce', {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
      comment: 'Nonce for sequential bet verification'
    })

    await queryInterface.addColumn('atomic_roulette_bets', 'next_server_seed_hash', {
      type: DataTypes.STRING,
      allowNull: true,
      comment: 'Hash of next server seed for pre-commitment'
    })

    // Update atomic_roulette_round_details to store server seed hash for transparency
    await queryInterface.addColumn('atomic_roulette_round_details', 'server_seed', {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
      comment: 'Server seed for the round - used to generate result (MUST be unique per round)'
    })

    await queryInterface.addColumn('atomic_roulette_round_details', 'server_seed_hash', {
      type: DataTypes.STRING,
      allowNull: true,
      comment: 'Pre-committed hash of server seed - shown before round starts'
    })

    // Add indexes for faster fairness verification queries
    await queryInterface.addIndex('atomic_roulette_bets', ['client_seed'], {
      name: 'index_atomic_roulette_bets_on_client_seed'
    })

    await queryInterface.addIndex('atomic_roulette_round_details', ['server_seed'], {
      name: 'index_atomic_roulette_round_details_on_server_seed',
      unique: true
    })
  },

  async down (queryInterface, DataTypes) {
    // Remove indexes
    await queryInterface.removeIndex('atomic_roulette_round_details', 'index_atomic_roulette_round_details_on_server_seed')
    await queryInterface.removeIndex('atomic_roulette_bets', 'index_atomic_roulette_bets_on_client_seed')

    // Remove columns from atomic_roulette_bets
    await queryInterface.removeColumn('atomic_roulette_bets', 'next_server_seed_hash')
    await queryInterface.removeColumn('atomic_roulette_bets', 'nonce')
    await queryInterface.removeColumn('atomic_roulette_bets', 'server_seed')
    await queryInterface.removeColumn('atomic_roulette_bets', 'client_seed')

    // Remove columns from atomic_roulette_round_details
    await queryInterface.removeColumn('atomic_roulette_round_details', 'server_seed_hash')
    await queryInterface.removeColumn('atomic_roulette_round_details', 'server_seed')
  }
})
