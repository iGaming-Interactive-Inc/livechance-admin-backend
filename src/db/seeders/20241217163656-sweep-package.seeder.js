'use strict'

export async function up(queryInterface) {
  await queryInterface.bulkInsert(
    { tableName: 'sweep_package', schema: 'public' },
    [
      {
        id: 1,
        gold_coin: 10000,
        sweep_coin: 10.10,
        admin_id: 1,
        amount_in_usd: 10.00,
        description: 'Basic Sweep Package 1',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package1.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        gold_coin: 20000,
        sweep_coin: 20.20,
        admin_id: 1,
        amount_in_usd: 20.00,
        description: 'Basic Sweep Package 2',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package2.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        gold_coin: 30000,
        sweep_coin: 30.30,
        admin_id: 1,
        amount_in_usd: 30.00,
        description: 'Basic Sweep Package 3',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package3.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        gold_coin: 40000,
        sweep_coin: 40.40,
        admin_id: 1,
        amount_in_usd: 40.00,
        description: 'Basic Sweep Package 4',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package4.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        gold_coin: 50000,
        sweep_coin: 50.50,
        admin_id: 1,
        amount_in_usd: 50.00,
        description: 'Basic Sweep Package 5',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package5.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 6,
        gold_coin: 60000,
        sweep_coin: 60.60,
        admin_id: 1,
        amount_in_usd: 60.00,
        description: 'Basic Sweep Package 6',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package6.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
    ]
  )
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete({ tableName: 'sweep_package', schema: 'public' }, null, {})
}
