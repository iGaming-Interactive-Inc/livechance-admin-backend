'use strict'

export default ({
  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('admin_users', [
      {
        first_name: 'Admin',
        last_name: 'User',
        user_name: 'superadmin',
        email: 'admin@livechance.com',
        admin_role_id: 1,
        encrypted_password: '$2a$12$aaz263q8gQhfxcKisnsc0u.2h2aaaJ2nkWh3mlYCHAFSDu/v/FWOq',
        active: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.bulkDelete('admin_users', null, {})
  }
})
