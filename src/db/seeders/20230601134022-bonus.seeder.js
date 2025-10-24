'use strict'

import { BONUS_TYPES, TURNAROUND_MULTIPLIERS } from '../../libs/constants'
export default ({

  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('bonus', [
      {
        days_to_clear: 7,
        promotion_title: 'Cashback',
        terms_and_conditions: 'Introducing the latest rewards iteration: Cashback Bonuses! A beloved feature in the Crypto Casino industry, now available for our esteemed players at Clutch! Say goodbye to the blues of losses, as users will now receive cashback on their daily losses. No need to manually activate it; our auto-activated cashback bonus ensures that users get their deserved cashback with every daily loss-back. Get ready to enjoy the thrill of gaming with added reassurance!',
        description: 'Cashback',
        bonus_type: BONUS_TYPES.CASHBACK,
        wagering_multiplier: TURNAROUND_MULTIPLIERS.CASHBACK,
        active: true,
        currency_code: 'USD',
        visible_in_promotions: true,
        claimed_count: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        days_to_clear: 30,
        promotion_title: 'Other',
        terms_and_conditions: 'Introducing another exciting addition: Special Bonuses! A cherished feature in the Crypto Casino sphere, now brought to you by Clutch in our latest rewards update. Get ready for a delightful surprise on special occasions, as users will receive special bonuses to enhance their gaming experience. Stay tuned for those memorable moments where the thrill of gaming meets extraordinary rewards!',
        description: 'Other',
        bonus_type: BONUS_TYPES.OTHER,
        wagering_multiplier: TURNAROUND_MULTIPLIERS.OTHER,
        active: true,
        currency_code: 'USD',
        visible_in_promotions: true,
        claimed_count: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        days_to_clear: 30,
        promotion_title: 'Registration Bonus',
        terms_and_conditions: 'The first part is the R$3 registration bonus, if a user successfully signs up, then they will get R$3. For a R$3 registration bonus, we have 30x wager requirements. That is, the total betting amount of user must reach 3*30=90, in order to meet the withdrawal criteria.',
        description: 'Registration Bonus ',
        bonus_type: BONUS_TYPES.REGISTRATION,
        active: true,
        currency_code: 'USD',
        wagering_multiplier: TURNAROUND_MULTIPLIERS.WELCOME,
        visible_in_promotions: true,
        joining_bonus_amount: 3,
        joining_bonus_chips: 10000,
        claimed_count: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        days_to_clear: 30,
        promotion_title: 'Deposit Bonus',
        terms_and_conditions: 'The deposit bonus, where the user gets 100% back on their  first recharge, up to R$1000. For example, if player A recharges 10 real money, he will get 10 as bonus, 20 in total. Player B recharges 2000, he will get 1000 as a bonus(since the maximum limit is 1000)The second recharge will return 50% as a bonus,up to R$1000.  The third recharge will return 25% as a bonus, up to R$1000.',
        description: 'Deposit Bonus ',
        bonus_percent: JSON.stringify({
          deposit1: 100,
          deposit2: 50,
          deposit3: 25
        }),
        bonus_type: BONUS_TYPES.DEPOSIT,
        active: true,
        currency_code: 'USD',
        wagering_multiplier: TURNAROUND_MULTIPLIERS.OTHER,
        visible_in_promotions: true,
        min_deposit: 500,
        max_deposit_bonus_amount: 1000,
        claimed_count: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        days_to_clear: 30,
        promotion_title: 'Referral Bonus',
        terms_and_conditions: '',
        description: 'Referral Bonus ',
        bonus_type: BONUS_TYPES.REFERRAL,
        active: true,
        currency_code: 'USD',
        wagering_multiplier: TURNAROUND_MULTIPLIERS.REFERRAL,
        visible_in_promotions: true,
        joining_bonus_amount: 3,
        joining_bonus_chips: 10000,
        claimed_count: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        days_to_clear: 30,
        promotion_title: 'Festive Bonus',
        terms_and_conditions: '',
        description: 'Festive Bonus ',
        bonus_type: BONUS_TYPES.FESTIVE,
        active: true,
        currency_code: 'USD',
        wagering_multiplier: TURNAROUND_MULTIPLIERS.FESTIVE,
        visible_in_promotions: true,
        joining_bonus_amount: 3,
        joining_bonus_chips: 10000,
        claimed_count: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        days_to_clear: 30,
        promotion_title: 'First Purchase Bonus',
        terms_and_conditions: '',
        description: 'First Purchase Bonus ',
        bonus_type: BONUS_TYPES.PURCHASE,
        active: true,
        currency_code: 'USD',
        wagering_multiplier: TURNAROUND_MULTIPLIERS.PURCHASE,
        visible_in_promotions: true,
        claimed_count: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('bonus', null, {})
  }
})
