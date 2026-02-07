'use strict'

import axios from 'axios'

const BREEZE_API_URL = 'https://api.breeze.cash/v2/products'
const BREEZE_API_KEY = process.env.BREEZE_CASH_API_KEY || '' // Add your Breeze API key to .env

export async function up (queryInterface, Sequelize) {
  // Fetch all sweep packages that don't have a product_id yet
  const [sweepPackages] = await queryInterface.sequelize.query(
    `SELECT id, gold_coin, sweep_coin, amount_in_usd, description, image_url, more_details
     FROM public.sweep_package
     ORDER BY id ASC`
  )

  console.log(`Found ${sweepPackages.length} sweep packages`)

  for (const pkg of sweepPackages) {
    try {
      const moreDetails = typeof pkg.more_details === 'string'
        ? JSON.parse(pkg.more_details)
        : pkg.more_details

      const isFirstPurchaseBonus = moreDetails?.firstPurchaseBonusPackage === true

      // Prepare payload for Breeze API
      const payload = {
        displayName: 'BlueChips',
        currency: 'USD',
        amount: parseFloat(pkg.amount_in_usd),
        description: pkg.description,
        image: pkg.image_url || `https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Purchase_packages/${pkg.gold_coin / 1000}K.png`,
        type: 'REGULAR'
      }

      console.log(`Creating Breeze product for package ID ${pkg.id} ($${pkg.amount_in_usd})...`)

      // Call Breeze API to create product
      const response = await axios.post(BREEZE_API_URL, payload, {
        headers: {
          'Content-Type': 'application/json'
        },
        auth: {
          username: BREEZE_API_KEY,
          password: ''
        }
      })

      const productId = response.data.id || response.data.productId

      if (!productId) {
        console.error(`Failed to get product_id from Breeze API for package ID ${pkg.id}`)
        console.error('Response:', JSON.stringify(response.data))
        continue
      }

      // Update sweep_package with the returned product_id
      await queryInterface.bulkUpdate(
        { tableName: 'sweep_package', schema: 'public' },
        { product_id: productId },
        { id: pkg.id }
      )

      console.log(`✓ Package ID ${pkg.id} updated with product_id: ${productId}`)

      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500))
    } catch (error) {
      console.error(`Error creating Breeze product for package ID ${pkg.id}:`, error.message)
      if (error.response) {
        console.error('API Response:', JSON.stringify(error.response.data))
      }
      // Continue with next package instead of failing the entire seeder
    }
  }

  console.log('Breeze product creation completed')
}

export async function down (queryInterface, Sequelize) {
  // Note: This will only clear product_ids, not delete products from Breeze
  // You may need to manually delete products from Breeze if needed
  console.log('Rolling back: Clearing product_id from sweep packages...')

  await queryInterface.bulkUpdate(
    { tableName: 'sweep_package', schema: 'public' },
    { product_id: null },
    {}
  )

  console.log('Rollback completed: All product_ids cleared')
}
