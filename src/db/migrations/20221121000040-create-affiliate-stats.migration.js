'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('affiliate_stats', {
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
        onDelete: 'CASCADE',
        field: 'affiliate_id'
      },
      totalClicks: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: 'total_clicks'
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

    await queryInterface.addIndex('affiliate_stats', ['affiliate_id'], {
      name: 'index_affiliate_stats_on_affiliate_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('affiliate_stats', { schema: 'public' })
  }
})
