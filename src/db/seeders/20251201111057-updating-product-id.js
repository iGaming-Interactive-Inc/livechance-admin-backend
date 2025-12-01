'use strict'

export async function up (queryInterface) {
  // $10 package
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prd_812804cc8cae995c' },
    { id: 1 }
  )

  // $20 regular package (id: 2)
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prd_93e8317b86e3f944' },
    { id: 2 }
  )

  // $50 package
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prd_593ff91ab1ae23f3' },
    { id: 3 }
  )

  // $100 package
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prd_474893f9a2a85a52' },
    { id: 4 }
  )

  // $250 package
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prd_cbb89c62080047ec' },
    { id: 5 }
  )

  // $500 package
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prd_8b03a980e23d0657' },
    { id: 6 }
  )

  // $20 First Purchase Bonus Package (id: 7)
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: 'prd_c65c2cceb148e418' },
    { id: 7 }
  )
}

export async function down (queryInterface) {
  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: null },
    { id: [1, 2, 3, 4, 5, 6, 7] }
  )
}
