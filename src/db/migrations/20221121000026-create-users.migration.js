'use strict'

import { USER_TYPES } from '../../libs/constants'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('users', {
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
      email: {
        type: DataTypes.STRING,
        allowNull: true
      },
      emailVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'email_verified'
      },
      encryptedPassword: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'encrypted_password'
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
      dateOfBirth: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'date_of_birth'
      },
      gender: {
        type: DataTypes.STRING,
        allowNull: true
      },
      profileImageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'profile_image_url'
      },
      locale: {
        type: DataTypes.STRING,
        allowNull: true
      },
      signInCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: 'sign_in_count'
      },
      signInIp: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'sign_in_ip'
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
      deletedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'deleted_at'
      },
      userName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'user_name'
      },
      countryCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'country_code'
      },
      active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true
      },
      selfExclusion: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'self_exclusion'
      },
      vipLevel: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        field: 'vip_level'
      },
      nickName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'nick_name'
      },
      disabledAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'disabled_at'
      },
      disabledByType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'disabled_by_type'
      },
      disabledById: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'disabled_by_id'
      },
      phoneCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'phone_code'
      },
      nonce: {
        type: DataTypes.STRING,
        allowNull: true
      },
      ethereumAddress: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'ethereum_address'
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
      referralCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'referral_code'
      },
      referrerCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'referrer_code'
      },
      affiliatedBy: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'affiliated_by'
      },
      lastLogin: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'last_login'
      },
      userType: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: USER_TYPES.USER,
        field: 'user_type'
      },
      country: {
        type: DataTypes.STRING,
        allowNull: true
      },
      userUniqueId: {
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        field: 'user_unique_id'
      },
      sumsubKycStatus: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'sumsub_kyc_status'

      },
      applicantId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'applicant_id'

      },
      group: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'group'
      },
      isWithdrawEnabled: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
        field: 'is_withdraw_enabled'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('users', ['affiliated_by'], {
      name: 'index_users_on_affiliated_by'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('users', { schema: 'public' })
  }
})
