import { BET_RESULT, DEFAULT_GAME_ID, USER_TYPES } from '../../libs/constants'

export default (sequelize, DataTypes) => {
  const AtomicRouletteHostBet = sequelize.define('AtomicRouletteHostBet', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    actioneeType: {
      type: DataTypes.ENUM(Object.values(USER_TYPES)),
      allowNull: false,
    },
    actioneeId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    gameId: {
      allowNull: true,
      type: DataTypes.BIGINT
    },
    roundId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    betDetails: {
      type: DataTypes.ARRAY(DataTypes.JSON),
      allowNull: true
    },
    betAmount: {
      type: DataTypes.DECIMAL(20, 8),
      allowNull: false
    },
    winningNumber: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    winningAmount: {
      type: DataTypes.DECIMAL,
      allowNull: true
    },
    result: {
      type: DataTypes.ENUM(Object.values(BET_RESULT)),
      allowNull: false,
      defaultValue: BET_RESULT.PENDING
    },
    currencyId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    currentGameSettings: {
      type: DataTypes.JSONB,
      allowNull: false
    },
    extraData: {
      type: DataTypes.JSONB,
      allowNull: true
    }
  }, {
    sequelize,
    underscored: true,
    tableName: 'atomic_roulette_host_bets',
    timestamps: true,
    schema: 'public',
    indexes: [
      {
        name: 'atomic_roulette_host_bets_pkey',
        unique: true,
        fields: [
          { name: 'id' }
        ]
      },
      {
        name: 'index_atomic_roulette_host_bets_on_currency_id',
        fields: [
          { name: 'currency_id' }
        ]
      },
      {
        name: 'index_atomic_roulette_host_bets_on_round_id',
        fields: [
          { name: 'round_id' }
        ]
      },
      {
        name: 'index_atomic_roulette_host_bets_on_result',
        fields: [
          { name: 'result' }
        ]
      }
    ]
  })

  // AtomicRouletteHostBet.associate = function (models) {
  //   AtomicRouletteHostBet.belongsTo(models.AtomicRouletteRoundDetail, { as: 'atomicRouletteRoundDetail', foreignKey: 'roundId', targetKey: 'roundId' })
  //   AtomicRouletteHostBet.belongsTo(models.User, { as: 'user', foreignKey: 'userId' })
  //   AtomicRouletteHostBet.belongsTo(models.Currency, { as: 'currency', foreignKey: 'currencyId' })
  //   AtomicRouletteHostBet.belongsTo(models.Game, { as: 'game', foreignKey: 'gameId' })
  //   AtomicRouletteHostBet.hasMany(models.Transaction, { as: 'transactions', foreignKey: 'betId', constraints: false, scope: { gameId: DEFAULT_GAME_ID.ATOMIC_ROULETTE } })
  //   AtomicRouletteHostBet.belongsTo(models.Host, { as: 'host', foreignKey: 'actioneeId' })
  // }

  return AtomicRouletteHostBet
}
