'use strict'

export async function up (queryInterface) {
  await queryInterface.bulkInsert(
    { tableName: 'sweep_package', schema: 'public' },
    [
      {
        id: 7,
        gold_coin: 30000,
        sweep_coin: 30.01,
        admin_id: 1,
        amount_in_usd: 20.00,
        description: 'First Purchase Sweep Package That will get you started - $20',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package10.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'], firstPurchaseBonusPackage: true }),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]
  )
}

export async function down (queryInterface) {
  await queryInterface.bulkDelete(
    { tableName: 'sweep_package', schema: 'public' },
    null,
    {}
  )
}
