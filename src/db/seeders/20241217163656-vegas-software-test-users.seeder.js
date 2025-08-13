'use strict'

export default ({
  /**
   * Seeder for Vegas Software test users and related data
   * Creates test users with wallets and currencies for testing Vegas Software integration
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    try {
      // First, ensure we have a currency
      const currencies = await queryInterface.bulkInsert('currencies', [
        {
          id: 6,
          name: 'US Dollar',
          code: 'USD',
          primary: true,
          exchange_rate: 1.0,
          is_fiat: true,
          units: JSON.stringify({ symbol: '$', position: 'before' }),
          network: JSON.stringify({ type: 'fiat' }),
          created_at: new Date(),
          updated_at: new Date()
        },
        {
          id: 7,
          name: 'Euro',
          code: 'EUR',
          primary: false,
          exchange_rate: 0.85,
          is_fiat: true,
          units: JSON.stringify({ symbol: '€', position: 'before' }),
          network: JSON.stringify({ type: 'fiat' }),
          created_at: new Date(),
          updated_at: new Date()
        }
      ], { returning: true })

      const usdCurrency = currencies[0]
      const eurCurrency = currencies[1]

      // Create test users
      const users = await queryInterface.bulkInsert('users', [
        {
          first_name: 'Demo',
          last_name: 'User',
          email: 'demo@livechance.com',
          email_verified: true,
          encrypted_password: '$2a$12$LC08CgwrCL5KGf2MYZLhVOxTHBpMeLOL5iAQmimUjOHn6J7Ci4uZG', // password: password123
          phone: '+1234567890',
          phone_code: '+1',
          phone_verified: true,
          date_of_birth: new Date('1990-01-01'),
          gender: 'male',
          profile_image_url: 'https://via.placeholder.com/150',
          locale: 'en',
          sign_in_count: 5,
          sign_in_ip: '192.168.1.1',
          parent_type: null,
          parent_id: null,
          user_name: 'demo1',
          country_code: 'US',
          active: true,
          self_exclusion: null,
          deleted_at: null,
          vip_level: 1,
          nick_name: 'DemoPlayer',
          disabled_at: null,
          disabled_by_type: null,
          disabled_by_id: null,
          nonce: 'demo_nonce_123',
          ethereum_address: null,
          two_factor_secret_key: null,
          two_factor_enabled: false,
          referral_code: 'DEMO123',
          referrer_code: null,
          affiliated_by: null,
          last_login: new Date(),
          user_type: 'USER',
          country: 'United States',
          user_unique_id: 'demo_user_001',
          sumsub_kyc_status: 'APPROVED',
          applicant_id: 'demo_applicant_001',
          is_withdraw_enabled: true,
          bet_count: 25,
          is_live_streaming_active: false,
          created_at: new Date(),
          updated_at: new Date()
        },
        {
          first_name: 'Test',
          last_name: 'Player',
          email: 'test@livechance.com',
          email_verified: true,
          encrypted_password: '$2a$12$LC08CgwrCL5KGf2MYZLhVOxTHBpMeLOL5iAQmimUjOHn6J7Ci4uZG', // password: password123
          phone: '+9876543210',
          phone_code: '+1',
          phone_verified: true,
          date_of_birth: new Date('1985-05-15'),
          gender: 'female',
          profile_image_url: 'https://via.placeholder.com/150',
          locale: 'en',
          sign_in_count: 12,
          sign_in_ip: '192.168.1.2',
          parent_type: null,
          parent_id: null,
          user_name: 'testplayer',
          country_code: 'US',
          active: true,
          self_exclusion: null,
          deleted_at: null,
          vip_level: 2,
          nick_name: 'TestPlayer',
          disabled_at: null,
          disabled_by_type: null,
          disabled_by_id: null,
          nonce: 'test_nonce_456',
          ethereum_address: null,
          two_factor_secret_key: null,
          two_factor_enabled: false,
          referral_code: 'TEST456',
          referrer_code: null,
          affiliated_by: null,
          last_login: new Date(),
          user_type: 'USER',
          country: 'United States',
          user_unique_id: 'test_user_002',
          sumsub_kyc_status: 'APPROVED',
          applicant_id: 'test_applicant_002',
          is_withdraw_enabled: true,
          bet_count: 50,
          is_live_streaming_active: false,
          created_at: new Date(),
          updated_at: new Date()
        },
        {
          first_name: 'Vegas',
          last_name: 'Tester',
          email: 'vegas@livechance.com',
          email_verified: true,
          encrypted_password: '$2a$12$LC08CgwrCL5KGf2MYZLhVOxTHBpMeLOL5iAQmimUjOHn6J7Ci4uZG', // password: password123
          phone: '+1112223333',
          phone_code: '+1',
          phone_verified: true,
          date_of_birth: new Date('1988-12-25'),
          gender: 'male',
          profile_image_url: 'https://via.placeholder.com/150',
          locale: 'en',
          sign_in_count: 8,
          sign_in_ip: '192.168.1.3',
          parent_type: null,
          parent_id: null,
          user_name: 'vegastester',
          country_code: 'US',
          active: true,
          self_exclusion: null,
          deleted_at: null,
          vip_level: 1,
          nick_name: 'VegasTester',
          disabled_at: null,
          disabled_by_type: null,
          disabled_by_id: null,
          nonce: 'vegas_nonce_789',
          ethereum_address: null,
          two_factor_secret_key: null,
          two_factor_enabled: false,
          referral_code: 'VEGAS789',
          referrer_code: null,
          affiliated_by: null,
          last_login: new Date(),
          user_type: 'USER',
          country: 'United States',
          user_unique_id: 'vegas_user_003',
          sumsub_kyc_status: 'APPROVED',
          applicant_id: 'vegas_applicant_003',
          is_withdraw_enabled: true,
          bet_count: 15,
          is_live_streaming_active: false,
          created_at: new Date(),
          updated_at: new Date()
        }
      ], { returning: true })

      // Create wallets for each user
      const wallets = []
      users.forEach((user, index) => {
      // USD wallet (primary)
        wallets.push({
          amount: 1000.00 + (index * 500), // Different amounts for each user
          primary: true,
          currency_id: usdCurrency.id,
          owner_type: 'USER',
          owner_id: user.id,
          network: 'fiat',
          non_cash_amount: 0.0,
          bonus_balance: 100.00 + (index * 50),
          wallet_address: null,
          wallet_id: `wallet_${user.id}_usd`,
          created_at: new Date(),
          updated_at: new Date()
        })

        // EUR wallet (secondary)
        wallets.push({
          amount: 800.00 + (index * 400),
          primary: false,
          currency_id: eurCurrency.id,
          owner_type: 'USER',
          owner_id: user.id,
          network: 'fiat',
          non_cash_amount: 0.0,
          bonus_balance: 80.00 + (index * 40),
          wallet_address: null,
          wallet_id: `wallet_${user.id}_eur`,
          created_at: new Date(),
          updated_at: new Date()
        })
      })

      await queryInterface.bulkInsert('wallets', wallets)

      console.log('✅ Vegas Software test users seeder completed successfully!')
      console.log(`📊 Created ${users.length} users with wallets and sample transactions`)
      console.log('🔑 Test credentials:')
      console.log('   - demo1 / password123')
      console.log('   - testplayer / password123')
      console.log('   - vegastester / password123')
    } catch (error) {
      console.error('Error in Vegas Software test users seeder:', error)
      throw error
    }
  },

  async down (queryInterface) {
    // Remove all test data
    await queryInterface.bulkDelete('transactions', {
      description: 'Initial deposit for testing'
    })
    await queryInterface.bulkDelete('transactions', {
      description: 'Sample bet transaction'
    })
    await queryInterface.bulkDelete('wallets', {
      wallet_id: { [queryInterface.Sequelize.Op.like]: 'wallet_%' }
    })
    await queryInterface.bulkDelete('users', {
      user_name: { [queryInterface.Sequelize.Op.in]: ['demo1', 'testplayer', 'vegastester'] }
    })
    await queryInterface.bulkDelete('currencies', {
      code: { [queryInterface.Sequelize.Op.in]: ['USD', 'EUR'] }
    })

    console.log('✅ Vegas Software test users seeder rolled back successfully!')
  }
})
