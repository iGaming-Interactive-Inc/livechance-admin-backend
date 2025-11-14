'use strict'

import { PERMISSIONS } from '../../libs/permissions'

export default {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('admin_roles', [
      {
        name: 'InTarget Administrator',
        role_type: 'InTarget role',
        permission: JSON.stringify(PERMISSIONS),
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('admin_roles', {
      name: 'InTarget Administrator'
    })
  }
}
