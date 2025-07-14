'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('admin_login_logs', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      loginTime: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'login_time'
      },
      name: {
        type: DataTypes.STRING,
        allowNull: true
      },
      adminUserId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'admin_user_id'
      },
      loginIp: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'login_ip'
      },
      loginDeviceCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'login_device_code'
      },
      device: {
        type: DataTypes.STRING,
        allowNull: true
      },
      deviceType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'device_type'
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
    await queryInterface.dropTable('admin_login_logs', { schema: 'public' })
  }
})
