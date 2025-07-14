'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('admin_users', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      adminRoleId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'admin_role_id'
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
      userName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'user_name'
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: true
      },
      phoneVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'phone_verified'
      },
      parentType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'parent_type'
      },
      parentId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'parent_id'
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: ''
      },
      encryptedPassword: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: '',
        field: 'encrypted_password'
      },
      resetPasswordToken: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'reset_password_token'
      },
      resetPasswordSentAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'reset_password_sent_at'
      },
      rememberCreatedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'remember_created_at'
      },
      confirmationToken: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'confirmation_token'
      },
      confirmedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'confirmed_at'
      },
      confirmationSentAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'confirmation_sent_at'
      },
      unconfirmedEmail: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'unconfirmed_email'
      },
      agentName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'agent_name'
      },
      active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true
      },
      deactivatedById: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'deactivated_by_id'
      },
      deactivatedByType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'deactivated_by_type'
      },
      deactivatedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'deactivated_at'
      },
      token: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'token'
      },
      twoFactorSecretKey: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'two_factor_secret_key'
      },
      twoFactorEnabled: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'two_factor_enabled'
      },
      permission: {
        type: DataTypes.JSONB,
        allowNull: false,
        defaultValue: {}
      },
      loginTime: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'login_time'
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

    await queryInterface.addIndex('admin_users', ['confirmation_token'], {
      name: 'index_admin_users_on_confirmation_token',
      unique: true
    })

    await queryInterface.addIndex('admin_users', ['email'], {
      name: 'index_admin_users_on_email',
      unique: true
    })

    await queryInterface.addIndex('admin_users', ['parent_type', 'parent_id'], {
      name: 'index_admin_users_on_parent_type_and_parent_id'
    })

    await queryInterface.addIndex('admin_users', ['reset_password_token'], {
      name: 'index_admin_users_on_reset_password_token',
      unique: true
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('admin_users', { schema: 'public' })
  }
})
