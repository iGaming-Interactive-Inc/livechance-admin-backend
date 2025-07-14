'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('affiliate_settlements', {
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
      settlementId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        field: 'settlement_id'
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
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      currentCommisionSetting: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'current_commision_setting'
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

    await queryInterface.addIndex('affiliate_settlements', ['affiliate_id'], {
      name: 'index_affiliate_settlements_on_affiliate_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('affiliate_settlements', { schema: 'public' })
  }
})
