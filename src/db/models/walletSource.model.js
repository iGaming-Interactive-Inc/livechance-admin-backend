import { DataTypes } from 'sequelize'

/**
 * WalletSource Model
 * Tracks different sources of SC (Sweep Coins) with independent playthrough requirements
 * Each source (purchase, welcome bonus, cashback, festive) has its own turnaround multiplier
 */
export default function (sequelize) {
  const WalletSource = sequelize.define('WalletSource', {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'user_id',
      references: {
        model: 'users',
        key: 'id'
      }
    },
    walletId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'wallet_id',
      references: {
        model: 'wallets',
        key: 'id'
      }
    },
    sourceType: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'source_type',
      comment: 'Type of source: purchase, welcome, cashback, festive, referral'
    },
    initialAmount: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 0,
      field: 'initial_amount',
      comment: 'Initial SC amount from this source'
    },
    turnaroundMultiplier: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      field: 'turnaround_multiplier',
      comment: 'Multiplier for playthrough requirement (1x, 3x, 5x, etc.)'
    },
    requiredPlaythrough: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 0,
      field: 'required_playthrough',
      comment: 'Total wagering required (initialAmount × turnaroundMultiplier)'
    },
    completedPlaythrough: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 0,
      field: 'completed_playthrough',
      comment: 'Amount wagered so far from this source'
    },
    redeemableAmount: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 0,
      field: 'redeemable_amount',
      comment: 'Current redeemable amount based on playthrough progress'
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'active',
      comment: 'Status: active, completed, redeemed, expired'
    },
    bonusId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: 'bonus_id',
      references: {
        model: 'bonuses',
        key: 'id'
      },
      comment: 'Reference to bonus if this source is from a bonus'
    },
    transactionId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'transaction_id',
      comment: 'Reference to transaction if this source is from a purchase'
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'expires_at',
      comment: 'Expiration date for this source (if applicable)'
    },
    moreDetails: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
      field: 'more_details',
      comment: 'Additional details (event name, package details, etc.)'
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'updated_at'
    }
  }, {
    sequelize,
    tableName: 'wallet_sources',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: 'wallet_sources_user_id_idx',
        fields: ['user_id']
      },
      {
        name: 'wallet_sources_wallet_id_idx',
        fields: ['wallet_id']
      },
      {
        name: 'wallet_sources_status_idx',
        fields: ['status']
      },
      {
        name: 'wallet_sources_source_type_idx',
        fields: ['source_type']
      },
      {
        name: 'wallet_sources_user_id_status_idx',
        fields: ['user_id', 'status']
      }
    ]
  })

  WalletSource.associate = (models) => {
    WalletSource.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'User'
    })

    WalletSource.belongsTo(models.Wallet, {
      foreignKey: 'walletId',
      as: 'Wallet'
    })

    WalletSource.belongsTo(models.Bonus, {
      foreignKey: 'bonusId',
      as: 'Bonus'
    })
  }

  return WalletSource
}
