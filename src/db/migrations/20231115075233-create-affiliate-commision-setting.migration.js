'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('affiliate_commision_settings', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      affiliateId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: 'affiliates',
          key: 'id'
        },
        field: 'affiliate_id'
      },
      profitCommisionPercentage: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        field: 'profit_commision_percentage'
      },
      wageredCommisionPercentage: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        field: 'wagered_commision_percentage'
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

    await queryInterface.addIndex('affiliate_commision_settings', ['affiliate_id'], {
      name: 'index_affiliate_commision_settings_on_affiliate_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('affiliate_commision_settings', { schema: 'public' })
  }
})
