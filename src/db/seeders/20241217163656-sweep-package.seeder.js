'use strict'

export async function up (queryInterface) {
  await queryInterface.bulkInsert(
    { tableName: 'sweep_package', schema: 'public' },
    [
      {
        id: 1,
        gold_coin: 10000,
        sweep_coin: 10.10,
        admin_id: 1,
        amount_in_usd: 10.00,
        description: 'Sweep Package - $10',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package10.png',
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
        description: 'Sweep Package - $20',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package20.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        gold_coin: 50000,
        sweep_coin: 50.50,
        admin_id: 1,
        amount_in_usd: 50.00,
        description: 'Sweep Package - $50',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package50.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        gold_coin: 100000,
        sweep_coin: 101.00,
        admin_id: 1,
        amount_in_usd: 100.00,
        description: 'Sweep Package - $100',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package100.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        gold_coin: 250000,
        sweep_coin: 252.50,
        admin_id: 1,
        amount_in_usd: 250.00,
        description: 'Sweep Package - $250',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package250.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 6,
        gold_coin: 500000,
        sweep_coin: 505.00,
        admin_id: 1,
        amount_in_usd: 500.00,
        description: 'Sweep Package - $500',
        status: 'active',
        bonus_percentage: 0.0,
        image_url: 'http://example.com/images/package500.png',
        valid_till: null,
        more_details: JSON.stringify({ perks: ['No Ads', 'Priority Support'] }),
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
