'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('visited_user_details', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      email: {
        type: DataTypes.STRING,
        allowNull: true
      },
      promoCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'promo_code'
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true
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
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('visited_user_details', { schema: 'public' })
  }
})
