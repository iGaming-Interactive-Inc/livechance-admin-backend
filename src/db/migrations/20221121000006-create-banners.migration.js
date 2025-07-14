'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('banners', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: true
      },
      imageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'image_url'
      },
      redirectUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'redirect_url'
      },
      bannerType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'banner_type'
      },
      order: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      enabled: {
        type: DataTypes.BOOLEAN,
        allowNull: true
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
      isMobile: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'is_mobile'
      },
      mobileImageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'mobile_image_url'
      }
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('banners', { schema: 'public' })
  }
})
