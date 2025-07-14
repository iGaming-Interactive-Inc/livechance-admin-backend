'use strict'

import { GAMES, DEFAULT_GAME_ID } from '../../libs/constants'

export default ({
  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('game_images', [
      {
        game_id: DEFAULT_GAME_ID.CRASH,
        name: GAMES.CRASH,
        enabled: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        game_id: DEFAULT_GAME_ID.DICE,
        name: GAMES.DICE,
        enabled: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        game_id: DEFAULT_GAME_ID.BLACKJACK,
        name: GAMES.BLACKJACK,
        enabled: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        game_id: DEFAULT_GAME_ID.ROULETTE,
        name: GAMES.ROULETTE,
        enabled: false,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('game_images', null, {})
  }
})
