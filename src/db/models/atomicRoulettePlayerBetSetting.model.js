'use strict'

export default (sequelize, DataTypes) => {
  const AtomicRoulettePlayerBetSetting = sequelize.define('AtomicRoulettePlayerBetSetting', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    betId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    maxSpins: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    defaultBet: {
      type: DataTypes.STRING,
      allowNull: true
    },
    defaultAmount: {
      type: DataTypes.DECIMAL(20, 8),
      allowNull: true
    }
  }, {
    sequelize,
    underscored: true,
    tableName: 'atomic_roulette_player_bet_settings',
    timestamps: true,
    schema: 'public'
  })

  AtomicRoulettePlayerBetSetting.associate = function (models) {
    AtomicRoulettePlayerBetSetting.belongsTo(models.User, {
      as: 'user',
      foreignKey: 'userId'
    })
  }

  return AtomicRoulettePlayerBetSetting
}
