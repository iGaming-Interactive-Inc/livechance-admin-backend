'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('admin_roles', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: true
      },
      roleType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'role_type'
      },
      operator: {
        type: DataTypes.STRING,
        allowNull: true
      },
      permission: {
        type: DataTypes.JSONB,
        allowNull: true
      },
      resourceType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'resource_type'
      },
      resourceId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'resource_id'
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

    await queryInterface.addIndex('admin_roles', ['name', 'resource_type', 'resource_id'], {
      name: 'index_admin_roles_on_name_and_resource_type_and_resource_id'
    })

    await queryInterface.addIndex('admin_roles', ['resource_type', 'resource_id'], {
      name: 'index_admin_roles_on_resource_type_and_resource_id'
    })
  },
  async down (queryInterface) {
    await queryInterface.dropTable('admin_roles', { schema: 'public' })
  }
})
