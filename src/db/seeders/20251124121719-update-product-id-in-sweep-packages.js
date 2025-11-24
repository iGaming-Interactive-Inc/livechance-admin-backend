'use strict'

export async function up (queryInterface) {
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prod_9efe71df7cc822a0' },
    { amount_in_usd: 10.00 }
  )

  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prod_e973d944c27c0a29' },
    { amount_in_usd: 20.00 }
  )

  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prod_bf0b69d59cc2503a' },
    { amount_in_usd: 50.00 }
  )

  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prod_63119a1ffbed8e42' },
    { amount_in_usd: 100.00 }
  )

  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prod_bb7e564c0b681cad' },
    { amount_in_usd: 250.00 }
  )

  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prod_571cc9c902c078c8' },
    { amount_in_usd: 500.00 }
  )
}

export async function down (queryInterface) {
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: null },
    {}
  )
}
