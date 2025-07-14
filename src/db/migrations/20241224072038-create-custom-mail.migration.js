'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('custom_mail', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      receiverId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'receiver_id'
      },
      receiverMail: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'receiver_mail'
      },
      subject: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      mail: {
        type: DataTypes.TEXT,
        allowNull: false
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
  },
  async down (queryInterface) {
    await queryInterface.dropTable('custom_mail', { schema: 'public' })
  }
})
