'use strict'

import { WAGERING_STATUS } from '../../libs/constants'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('user_bonus', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      bonusId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'bonus_id'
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
      bonusType: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'bonus_type'
      },
      freeSpinsQty: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'free_spins_qty'
      },
      bonusAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'bonus_amount'
      },
      amountToWager: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'amount_to_wager'
      },
      wageredAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'wagered_amount'
      },
      wageringStatus: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: WAGERING_STATUS.PENDING,
        field: 'wagering_status'
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      transactionId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'transaction_id'
      },
      claimedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        comment: 'date of issuing bonus to player, or when player claims any bonus',
        field: 'claimed_at'
      },
      expiresAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'expires_at'
      },
      readyToClaimAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'ready_to_claim_at'
      },
      games: {
        type: DataTypes.JSONB,
        allowNull: true
      },
      cashAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'cash_amount'
      },
      amountConverted: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0,
        field: 'amount_converted'
      },
      cancelledBy: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'cancelled_by'
      },
      claimedCount: {
        type: DataTypes.BIGINT,
        allowNull: false,
        defaultValue: 0,
        field: 'claimed_count'
      },
      referredUserId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'referred_user_id'
      },
      splitBonusAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'split_bonus_amount'
      },
      directBonusAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'direct_bonus_amount'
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
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('user_bonus', ['bonus_id'], {
      name: 'index_user_bonus_on_bonus_id'
    })
    await queryInterface.addIndex('user_bonus', ['user_id'], {
      name: 'index_user_bonus_on_user_id'
    })
    await queryInterface.addIndex('user_bonus', ['transaction_id'], {
      name: 'index_user_bonus_on_transaction_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('user_bonus', { schema: 'public' })
  }
})
