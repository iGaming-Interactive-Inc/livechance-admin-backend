'use strict'

import { GAMES, DEFAULT_GAME_ID } from '../../libs/constants'

export default ({
  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('games', [
      {
        id: DEFAULT_GAME_ID.CRASH,
        name: GAMES.CRASH,
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: DEFAULT_GAME_ID.DICE,
        name: GAMES.DICE,
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: DEFAULT_GAME_ID.BLACKJACK,
        name: GAMES.BLACKJACK,
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: DEFAULT_GAME_ID.ROULETTE,
        name: GAMES.ROULETTE,
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: DEFAULT_GAME_ID.ATOMIC_ROULETTE,
        name: GAMES.ATOMIC_ROULETTE,
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('games', null, {})
  }
})
