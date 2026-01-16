'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('sweep_package', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.BIGINT,
        field: 'id'
      },
      goldCoin: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'gold_coin'
      },
      sweepCoin: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: 'sweep_coin'
      },
      adminId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'admin_id'
      },
      amountInUsd: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: 'amount_in_usd'
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'description'
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'active',
        field: 'status'
      },
      bonusPercentage: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0.0,
        field: 'bonus_percentage'
      },
      imageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'image_url'
      },
      validTill: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'valid_till'
      },
      moreDetails: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'more_details'
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: 'created_at'
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: 'updated_at'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('sweep_package', ['admin_id'], {
      name: 'index_sweep_package_on_admin_id'
    })
  },

  async down (queryInterface) {
    await queryInterface.dropTable('sweep_package', { schema: 'public' })
  }
})
