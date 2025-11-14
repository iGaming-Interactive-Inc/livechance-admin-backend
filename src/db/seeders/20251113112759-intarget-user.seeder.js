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
        first_name: 'Intarget',
        last_name: 'User',
        user_name: 'intargetuser',
        email: 'intarget@livechance.com',
        admin_role_id: 4,
        encrypted_password: 'J+t8FVGqXLW99UzwPWjRLg==',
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
