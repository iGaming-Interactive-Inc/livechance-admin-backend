'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('partner_details', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'first_name'
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'last_name'
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true
        }
      },
      companyName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'company_name'
      },
      comment: {
        type: DataTypes.STRING,
        allowNull: false
      },
      partnerType: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'partner_type'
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
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('partner_details', { schema: 'public' })
  }
})
