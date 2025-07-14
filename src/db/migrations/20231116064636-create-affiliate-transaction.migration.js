'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('affiliate_transactions', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      affiliateId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'affiliates',
          key: 'id'
        },
        field: 'affiliate_id'
      },
      transactionId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        field: 'transaction_id'
      },
      profitCommisionAmount: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        field: 'profit_commision_amount'
      },
      wageredCommisionAmount: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        field: 'wagered_commision_amount'
      },
      comments: {
        type: DataTypes.STRING,
        allowNull: true
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      currentCommisionSetting: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'current_commision_setting'
      },
      transactionDate: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'transaction_date'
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

    await queryInterface.addIndex('affiliate_transactions', ['affiliate_id'], {
      name: 'index_affiliate_transaction_on_affiliate_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('affiliate_transactions', { schema: 'public' })
  }
})
