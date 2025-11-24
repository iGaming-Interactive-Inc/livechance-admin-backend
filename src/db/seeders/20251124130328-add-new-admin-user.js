'use strict'

export default ({
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('admin_users', [
      {
        first_name: 'Admin',
        last_name: 'One',
        user_name: 'admin1',
        email: 'admin1@livechance.com',
        admin_role_id: 1,
        encrypted_password: '$2a$15$XQBkFYeaGGWieKXNEqe5S./sQJG.7IKDMXxdhypLfSyS2ZjbOiQKe',
        active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        first_name: 'Admin',
        last_name: 'Two',
        user_name: 'admin2',
        email: 'admin2@livechance.com',
        admin_role_id: 1,
        encrypted_password: '$2a$15$XQBkFYeaGGWieKXNEqe5S./sQJG.7IKDMXxdhypLfSyS2ZjbOiQKe',
        active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        first_name: 'Admin',
        last_name: 'Three',
        user_name: 'admin3',
        email: 'admin3@livechance.com',
        admin_role_id: 1,
        encrypted_password: '$2a$15$XQBkFYeaGGWieKXNEqe5S./sQJG.7IKDMXxdhypLfSyS2ZjbOiQKe',
        active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        first_name: 'Admin',
        last_name: 'Four',
        user_name: 'admin4',
        email: 'admin4@livechance.com',
        admin_role_id: 1,
        encrypted_password: '$2a$15$XQBkFYeaGGWieKXNEqe5S./sQJG.7IKDMXxdhypLfSyS2ZjbOiQKe',
        active: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.bulkDelete(
      'admin_users',
      {
        email: [
          'admin1@livechance.com',
          'admin2@livechance.com',
          'admin3@livechance.com',
          'admin4@livechance.com'
        ]
      }
    )
  }
})
