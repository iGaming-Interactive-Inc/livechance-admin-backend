'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('wallets', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0
      },
      primary: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
      },
      currencyId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'currency_id'
      },
      ownerType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'owner_type'
      },
      ownerId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'owner_id'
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
      network: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'network'
      },
      nonCashAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0.0,
        field: 'non_cash_amount'
      },
      bonusBalance: {
        type: DataTypes.DOUBLE,
        defaultValue: 0.0,
        field: 'bonus_balance'
      },
      walletAddress: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'wallet_address'
      },
      walletId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        field: 'wallet_id'
      },
      scCoin: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {
          psc: 0,
          bsc: 0,
          wsc: 0
        },
        field: 'sc_coin'
      },
      isSweeped: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_sweeped'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('wallets', ['currency_id'], {
      name: 'index_wallets_on_currency_id'
    })
    await queryInterface.addIndex('wallets', ['owner_type', 'owner_id'], {
      name: 'index_wallets_on_owner_type_and_owner_id'
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('wallets', { schema: 'public' })
  }
})
