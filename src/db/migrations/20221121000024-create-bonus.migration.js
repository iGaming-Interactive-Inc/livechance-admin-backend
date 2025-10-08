'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('bonus', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      actioneeId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'actionee_id'
      },
      validFrom: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'valid_from'
      },
      validUpto: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'valid_upto'
      },
      daysToClear: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'days_to_clear'
      },
      promotionTitle: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'promotion_title'
      },
      termsAndConditions: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'terms_and_conditions'
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      bonusPercent: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'bonus_percent'
      },
      bonusType: {
        type: DataTypes.STRING,
        allowNull: false,
        comment: 'welcome- welcome bonus freespins- spin bonus, deposit- deposit bonus',
        field: 'bonus_type'
      },
      active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
      },
      freeSpinQuantity: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'free_spin_quantity'
      },
      maxFreeSpinBetAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'max_free_spin_bet_amount'
      },
      maxFreeSpinWinAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'max_free_spin_win_amount'
      },
      currencyCode: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'currency_code'
      },
      imageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'image_url'
      },
      wageringMultiplier: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
        field: 'wagering_multiplier'
      },
      visibleInPromotions: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'visible_in_promotions'
      },
      minDeposit: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'min_deposit'
      },
      joiningBonusAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'joining_bonus_amount'
      },
      joiningBonusChips: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'joining_bonus_chips'
      },
      referralBonusAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'referral_bonus_amount'
      },
      maxDepositBonusAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        field: 'max_deposit_bonus_amount'
      },
      claimedCount: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        field: 'claimed_count'
      },
      gameIds: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'game_ids'
      },
      splitDays: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'split_days'
      },
      directCreditPercent: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'direct_credit_percent'
      },
      splitCreditPercent: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'split_credit_percent'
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
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('bonus', { schema: 'public' })
  }
})
