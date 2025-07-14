'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('atomic_roulette_round_details', {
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
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        field: 'user_id'
      },
      winningNumber: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'winning_number'
      },
      roundState: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'round_state',
        comment: '0=Stopped and 1=Started'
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

    await queryInterface.addIndex('atomic_roulette_round_details', ['round_id'], {
      name: 'index_atomic_roulette_round_details_on_round_id'
    })
    await queryInterface.addIndex('atomic_roulette_round_details', ['round_state'], {
      name: 'index_atomic_roulette_round_details_on_round_state'
    })
    await queryInterface.addIndex('atomic_roulette_round_details', ['user_id'], {
      name: 'index_atomic_roulette_round_details_on_user_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('atomic_roulette_round_details', { schema: 'public' })
  }
})
