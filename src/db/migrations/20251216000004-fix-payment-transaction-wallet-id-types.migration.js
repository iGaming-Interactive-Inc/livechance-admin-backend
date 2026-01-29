'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    // Step 1: Add new BIGINT columns
    await queryInterface.addColumn('payment_transactions', 'source_wallet_id_new', {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: 'source_wallet_id_new'
    }, { schema: 'public' })

    await queryInterface.addColumn('payment_transactions', 'target_wallet_id_new', {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: 'target_wallet_id_new'
    }, { schema: 'public' })

    // Step 2: Copy and cast data from old columns to new columns
    // The regex '^[0-9]+$' checks if the string is purely numeric
    await queryInterface.sequelize.query(`
      UPDATE "public"."payment_transactions"
      SET "source_wallet_id_new" = CASE
        WHEN "source_wallet_id" ~ '^[0-9]+$' THEN "source_wallet_id"::BIGINT
        ELSE NULL
      END
      WHERE "source_wallet_id" IS NOT NULL;
    `)

    await queryInterface.sequelize.query(`
      UPDATE "public"."payment_transactions"
      SET "target_wallet_id_new" = CASE
        WHEN "target_wallet_id" ~ '^[0-9]+$' THEN "target_wallet_id"::BIGINT
        ELSE NULL
      END
      WHERE "target_wallet_id" IS NOT NULL;
    `)

    // Step 3: Drop old columns
    await queryInterface.removeColumn('payment_transactions', 'source_wallet_id', { schema: 'public' })
    await queryInterface.removeColumn('payment_transactions', 'target_wallet_id', { schema: 'public' })

    // Step 4: Rename new columns to original names
    await queryInterface.renameColumn('payment_transactions', 'source_wallet_id_new', 'source_wallet_id', { schema: 'public' })
    await queryInterface.renameColumn('payment_transactions', 'target_wallet_id_new', 'target_wallet_id', { schema: 'public' })

    // Step 5: Add foreign key constraints
    await queryInterface.addConstraint('payment_transactions', {
      fields: ['source_wallet_id'],
      type: 'foreign key',
      name: 'fk_payment_transactions_source_wallet',
      references: {
        table: 'wallets',
        field: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE'
    })

    await queryInterface.addConstraint('payment_transactions', {
      fields: ['target_wallet_id'],
      type: 'foreign key',
      name: 'fk_payment_transactions_target_wallet',
      references: {
        table: 'wallets',
        field: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE'
    })

    await queryInterface.addConstraint('payment_transactions', {
      fields: ['primary_wallet_id'],
      type: 'foreign key',
      name: 'fk_payment_transactions_primary_wallet',
      references: {
        table: 'wallets',
        field: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE'
    })
  },

  async down (queryInterface, DataTypes) {
    // Remove foreign key constraints
    await queryInterface.removeConstraint('payment_transactions', 'fk_payment_transactions_source_wallet', { schema: 'public' })
    await queryInterface.removeConstraint('payment_transactions', 'fk_payment_transactions_target_wallet', { schema: 'public' })
    await queryInterface.removeConstraint('payment_transactions', 'fk_payment_transactions_primary_wallet', { schema: 'public' })

    // Add back old STRING columns
    await queryInterface.addColumn('payment_transactions', 'source_wallet_id_old', {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'source_wallet_id_old'
    }, { schema: 'public' })

    await queryInterface.addColumn('payment_transactions', 'target_wallet_id_old', {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'target_wallet_id_old'
    }, { schema: 'public' })

    // Copy data back and convert to string
    await queryInterface.sequelize.query(`
      UPDATE "public"."payment_transactions"
      SET "source_wallet_id_old" = "source_wallet_id"::TEXT
      WHERE "source_wallet_id" IS NOT NULL;
    `)

    await queryInterface.sequelize.query(`
      UPDATE "public"."payment_transactions"
      SET "target_wallet_id_old" = "target_wallet_id"::TEXT
      WHERE "target_wallet_id" IS NOT NULL;
    `)

    // Drop BIGINT columns
    await queryInterface.removeColumn('payment_transactions', 'source_wallet_id', { schema: 'public' })
    await queryInterface.removeColumn('payment_transactions', 'target_wallet_id', { schema: 'public' })

    // Rename old columns back
    await queryInterface.renameColumn('payment_transactions', 'source_wallet_id_old', 'source_wallet_id', { schema: 'public' })
    await queryInterface.renameColumn('payment_transactions', 'target_wallet_id_old', 'target_wallet_id', { schema: 'public' })
  }
})
