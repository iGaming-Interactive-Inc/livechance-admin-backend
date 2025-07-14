'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('affiliate_setting_logs', {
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
      commisionSettingLogs: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'commision_setting_logs'
      },
      transactionLogs: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'transaction_logs'
      },
      settlementLogs: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'settlement_logs'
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

    await queryInterface.addIndex('affiliate_setting_logs', ['affiliate_id'], {
      name: 'index_affiliate_setting_logs_on_affiliate_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('affiliate_setting_logs', { schema: 'public' })
  }
})
