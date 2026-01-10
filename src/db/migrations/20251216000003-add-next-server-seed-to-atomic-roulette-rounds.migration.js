'use strict'

/**
 * Migration to add nextServerSeed fields to atomic_roulette_round_details for secure seed chain
 * SECURITY: Stores nextServerSeed in database (NOT Redis) to prevent prediction attacks
 */
export default ({
  async up (queryInterface, DataTypes) {
    // Add nextServerSeed to atomic_roulette_round_details
    // CRITICAL: This must be stored in DATABASE, not Redis, to prevent access before round starts
    await queryInterface.addColumn('atomic_roulette_round_details', 'next_server_seed', {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true, // SECURITY: Prevents seed reuse attacks
      comment: 'Pre-generated seed for next round - stored securely in database (NOT accessible until used)'
    })

    await queryInterface.addColumn('atomic_roulette_round_details', 'next_server_seed_hash', {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true, // SECURITY: Ensures hash uniqueness (derived from unique nextServerSeed)
      comment: 'Hash of next server seed - shown to players for pre-commitment chain verification'
    })

    // Add unique indexes for seed reuse prevention
    await queryInterface.addIndex('atomic_roulette_round_details', ['next_server_seed'], {
      name: 'index_atomic_roulette_round_details_on_next_server_seed',
      unique: true
    })

    await queryInterface.addIndex('atomic_roulette_round_details', ['next_server_seed_hash'], {
      name: 'index_atomic_roulette_round_details_on_next_server_seed_hash',
      unique: true
    })

    // Add unique index on server_seed_hash (currently missing from previous migration)
    await queryInterface.addIndex('atomic_roulette_round_details', ['server_seed_hash'], {
      name: 'index_atomic_roulette_round_details_on_server_seed_hash',
      unique: true
    })

    // Add index for efficient lookups when starting next round
    await queryInterface.addIndex('atomic_roulette_round_details', ['user_id', 'meeting_id', 'created_at'], {
      name: 'index_atomic_roulette_round_details_on_user_meeting_created'
    })
  },

  async down (queryInterface, DataTypes) {
    // Remove indexes
    await queryInterface.removeIndex('atomic_roulette_round_details', 'index_atomic_roulette_round_details_on_user_meeting_created')
    await queryInterface.removeIndex('atomic_roulette_round_details', 'index_atomic_roulette_round_details_on_server_seed_hash')
    await queryInterface.removeIndex('atomic_roulette_round_details', 'index_atomic_roulette_round_details_on_next_server_seed_hash')
    await queryInterface.removeIndex('atomic_roulette_round_details', 'index_atomic_roulette_round_details_on_next_server_seed')

    // Remove columns from atomic_roulette_round_details
    await queryInterface.removeColumn('atomic_roulette_round_details', 'next_server_seed_hash')
    await queryInterface.removeColumn('atomic_roulette_round_details', 'next_server_seed')
  }
})
