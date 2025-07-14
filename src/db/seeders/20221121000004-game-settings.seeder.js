'use strict'

import { DEFAULT_GAME_ID } from '../../libs/constants'

export default ({
  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('game_settings', [
      {
        id: 1,
        game_id: DEFAULT_GAME_ID.CRASH,
        min_bet: JSON.stringify({
          LC: 1,
          USD: 1,
          BTC: 1,
          ETH: 1,
          USDT: 1
        }),
        max_bet: JSON.stringify({
          LC: 20,
          USD: 20,
          BTC: 20,
          ETH: 20,
          USDT: 20
        }),
        max_profit: JSON.stringify({
          LC: 50,
          USD: 50,
          BTC: 50,
          ETH: 50,
          USDT: 50
        }),
        house_edge: 4,
        min_odds: 1,
        max_odds: 20,
        min_auto_rate: 1.01,
        is_active: true,
        maintenance_mode: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        game_id: DEFAULT_GAME_ID.DICE,
        min_bet: JSON.stringify({
          LC: 1,
          USD: 1,
          BTC: 1,
          ETH: 1,
          USDT: 1
        }),
        max_bet: JSON.stringify({
          LC: 20,
          USD: 20,
          BTC: 20,
          ETH: 20,
          USDT: 20
        }),
        max_profit: JSON.stringify({
          LC: 50,
          USD: 50,
          BTC: 50,
          ETH: 50,
          USDT: 50
        }),
        house_edge: 4,
        min_odds: 0.00,
        max_odds: 100.00,
        min_auto_rate: 0,
        is_active: true,
        maintenance_mode: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        game_id: DEFAULT_GAME_ID.BLACKJACK,
        min_bet: JSON.stringify({
          LC: 1,
          USD: 1,
          BTC: 1,
          ETH: 1,
          USDT: 1
        }),
        max_bet: JSON.stringify({
          LC: 20,
          USD: 20,
          BTC: 20,
          ETH: 20,
          USDT: 20
        }),
        max_profit: JSON.stringify({
          LC: 50,
          USD: 50,
          BTC: 50,
          ETH: 50,
          USDT: 50
        }),
        house_edge: 4,
        min_odds: 1,
        max_odds: 20,
        min_auto_rate: 0,
        is_active: true,
        maintenance_mode: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        game_id: DEFAULT_GAME_ID.ROULETTE,
        min_bet: JSON.stringify({
          LC: 1,
          USD: 1,
          BTC: 1,
          ETH: 1,
          USDT: 1
        }),
        max_bet: JSON.stringify({
          LC: 20,
          USD: 20,
          BTC: 20,
          ETH: 20,
          USDT: 20
        }),
        max_profit: JSON.stringify({
          LC: 50,
          USD: 50,
          BTC: 50,
          ETH: 50,
          USDT: 50
        }),
        house_edge: 4,
        min_odds: 1,
        max_odds: 20,
        min_auto_rate: 0,
        is_active: true,
        maintenance_mode: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        game_id: DEFAULT_GAME_ID.ATOMIC_ROULETTE,
        min_bet: JSON.stringify({
          LC: 1,
          USD: 1,
          BTC: 1,
          ETH: 1,
          USDT: 1
        }),
        max_bet: JSON.stringify({
          LC: 20,
          USD: 20,
          BTC: 20,
          ETH: 20,
          USDT: 20
        }),
        max_profit: JSON.stringify({
          LC: 50,
          USD: 50,
          BTC: 50,
          ETH: 50,
          USDT: 50
        }),
        house_edge: 4,
        min_odds: 1,
        max_odds: 36,
        min_auto_rate: 0,
        is_active: true,
        maintenance_mode: false,
        created_at: new Date(),
        updated_at: new Date(),
        tip_house_edge: 1
      }
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('game_settings', null, {})
  }
})
