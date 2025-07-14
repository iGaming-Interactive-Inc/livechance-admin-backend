'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('login_logs', {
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
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        field: 'user_id'
      },
      userName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'user_name'
      },
      loginIp: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'login_ip'
      },
      appVersion: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'app_version'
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
      systemVersion: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'system_version'
      },
      vipLevel: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'vip_level'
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
  async down (queryInterface) {
    await queryInterface.dropTable('login_logs', { schema: 'public' })
  }
})
