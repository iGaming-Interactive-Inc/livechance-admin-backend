'use strict'

export default {
  async up (queryInterface) {
    await queryInterface.renameColumn('user_tokens', 'actioneeType', 'actionee_type', {
      schema: 'public'
    })
  },

  async down (queryInterface) {
    await queryInterface.renameColumn('user_tokens', 'actionee_type', 'actioneeType', {
      schema: 'public'
    })
  }
}
