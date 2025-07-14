'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('hosts', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'first_name'
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'last_name'
      },
      profileImageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'profile_image_url'
      },
      userName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'user_name'
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'phone'
      },
      phoneVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        field: 'phone_verified'
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'email'
      },
      emailVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'email_verified'
      },
      active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true
      },
      encryptedPassword: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'encrypted_password'
      },
      dateOfBirth: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'date_of_birth'
      },
      countryCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'country_code'
      },
      isLiveStreamingActive: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'is_live_streaming_active'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'created_at'
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'updated_at'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('hosts', ['user_name'], {
      name: 'index_hosts_on_user_name'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('hosts', { schema: 'public' })
  }
})
