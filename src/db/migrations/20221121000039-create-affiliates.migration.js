
'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('affiliates', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      code: {
        type: DataTypes.STRING,
        allowNull: false
      },
      url: {
        type: DataTypes.STRING,
        allowNull: true
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true
      },
      ownerType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'owner_type'
      },
      ownerId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'owner_id'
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
      }

    }, { schema: 'public' })

    await queryInterface.addIndex('affiliates', ['owner_type', 'owner_id'], {
      name: 'index_affiliates_on_owner_type_and_owner_id'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('affiliates', { schema: 'public' })
  }
})
