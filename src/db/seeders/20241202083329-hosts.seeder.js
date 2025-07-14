'use strict'

export default ({
  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('hosts', [
      {
        first_name: 'Host',
        last_name: 'User1',
        user_name: 'host1',
        email: 'host1@livechance.com',
        email_verified: true,
        encrypted_password: '$2b$15$JFy4L4r31p3MPAs0YHG4rudC0xSwzlFbih.Qz/V0DAUoGZhec5M4q',
        active: true,
        is_live_streaming_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        first_name: 'Host',
        last_name: 'User2',
        user_name: 'host2',
        email: 'host2@livechance.com',
        email_verified: true,
        encrypted_password: '$2b$15$JFy4L4r31p3MPAs0YHG4rudC0xSwzlFbih.Qz/V0DAUoGZhec5M4q',
        active: true,
        is_live_streaming_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        first_name: 'Host',
        last_name: 'User3',
        user_name: 'host3',
        email: 'host3@livechance.com',
        email_verified: true,
        encrypted_password: '$2b$15$JFy4L4r31p3MPAs0YHG4rudC0xSwzlFbih.Qz/V0DAUoGZhec5M4q',
        active: true,
        is_live_streaming_active: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.bulkDelete('hosts', null, {})
  }
})
