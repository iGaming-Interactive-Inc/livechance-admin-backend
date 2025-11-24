'use strict';

export default {
  async up(queryInterface, Sequelize) {

    // Step 1 — Clean values that cannot be cast to JSON
    await queryInterface.bulkUpdate(
      'users',
      {
        sumsub_kyc_status: JSON.stringify({
          basicKyc: "",
          advancedKyc: ""
        })
      },
      {
        [Sequelize.Op.or]: [
          { sumsub_kyc_status: null },
          { sumsub_kyc_status: '' },
          // not starting with '{'
          Sequelize.where(
            Sequelize.col('sumsub_kyc_status'),
            { [Sequelize.Op.notILike]: '{%' }
          )
        ]
      }
    );

    // Step 2 — Convert STRING → JSONB using explicit USING (required by Postgres)
    await queryInterface.sequelize.query(`
      ALTER TABLE users
      ALTER COLUMN sumsub_kyc_status
      TYPE JSONB
      USING sumsub_kyc_status::jsonb;
    `);

    // Step 3 — Add default using Sequelize
    await queryInterface.changeColumn('users', 'sumsub_kyc_status', {
      type: Sequelize.JSONB,
      allowNull: true,
      defaultValue: {
        basicKyc: "",
        advancedKyc: ""
      }
    });
  },

  async down(queryInterface, Sequelize) {

    await queryInterface.changeColumn('users', 'sumsub_kyc_status', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: null
    });

    await queryInterface.sequelize.query(`
      ALTER TABLE users
      ALTER COLUMN sumsub_kyc_status
      TYPE TEXT
      USING sumsub_kyc_status::text;
    `);
  }
};
