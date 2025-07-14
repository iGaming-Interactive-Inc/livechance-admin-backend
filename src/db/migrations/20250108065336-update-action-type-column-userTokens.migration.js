'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Rename column from actioneeType to actionee_type
    await queryInterface.renameColumn('user_tokens', 'actioneeType', 'actionee_type');
  },

  async down(queryInterface, Sequelize) {
    // Revert the column name from actionee_type back to actioneeType
    await queryInterface.renameColumn('user_tokens', 'actionee_type', 'actioneeType');
  },
};
