'use strict'
import { PERMISSIONS } from '../../libs/permissions'

export default ({

  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('admin_roles', [
      {
        name: 'Super Administrator',
        role_type: 'SuperAdmin role',
        permission: JSON.stringify(PERMISSIONS),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'General Manager',
        role_type: 'Admin role',
        permission: JSON.stringify(PERMISSIONS),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Platform Administrator',
        role_type: 'Platform role',
        permission: JSON.stringify(PERMISSIONS),
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('admin_roles', null, {})
  }
})
