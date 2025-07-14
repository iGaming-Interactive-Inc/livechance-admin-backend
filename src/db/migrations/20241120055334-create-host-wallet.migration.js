'use strict'
export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('host_wallets', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.BIGINT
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
      ownerId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'owner_id'
      },
      network: {
        type: DataTypes.STRING,
        allowNull: true
      },
      nonCashAmount: {
        type: DataTypes.DOUBLE,
        defaultValue: 0.0,
        field: 'non_cash_amount'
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
        unique: true,
        field: 'wallet_id'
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

    await queryInterface.addIndex('host_wallets', ['currency_id'], {
      name: 'index_host_wallets_on_currency_id'
    })

    await queryInterface.addIndex('host_wallets', ['owner_id'], {
      name: 'index_host_wallets_on_owner_id'
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('host_wallets', { schema: 'public' })
  }
})
