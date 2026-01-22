'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    // 1. Add the column as nullable, with default UUID
    await queryInterface.addColumn('atomic_roulette_bets', 'transaction_id', {
      type: DataTypes.UUID,
      allowNull: true,
      defaultValue: DataTypes.UUIDV4,
      unique: true,
      field: 'transaction_id',
    }, { schema: 'public' })


    // 2. Ensure pgcrypto extension is enabled for gen_random_uuid()
    await queryInterface.sequelize.query(
      'CREATE EXTENSION IF NOT EXISTS "pgcrypto";'
    )

    // 3. Backfill existing rows with generated UUIDs
    await queryInterface.sequelize.query(
      `UPDATE "public"."atomic_roulette_bets" SET "transaction_id" = gen_random_uuid() WHERE "transaction_id" IS NULL;`
    )

    // 3. Alter column to NOT NULL
    await queryInterface.changeColumn('atomic_roulette_bets', 'transaction_id', {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      unique: true,
      field: 'transaction_id',
    }, { schema: 'public' })
  },

  async down (queryInterface) {
    await queryInterface.removeColumn('atomic_roulette_bets', 'transaction_id', { schema: 'public' })
  }
})
