'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('admin_users_admin_roles', {
      adminUserId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'admin_user_id'
      },
      adminRoleId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'admin_role_id'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex(
      'admin_users_admin_roles',
      ['admin_role_id'],
      { name: 'index_admin_users_admin_roles_on_admin_role_id' }
    )
    await queryInterface.addIndex(
      'admin_users_admin_roles',
      ['admin_user_id'],
      { name: 'index_admin_users_admin_roles_on_admin_user_id' }
    )
    await queryInterface.addIndex(
      'admin_users_admin_roles',
      ['admin_user_id', 'admin_role_id'],
      { name: 'index_admin_users_roles_on_admin_users_roles' }
    )
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('admin_users_admin_roles', {
      schema: 'public'
    })
  }
})
