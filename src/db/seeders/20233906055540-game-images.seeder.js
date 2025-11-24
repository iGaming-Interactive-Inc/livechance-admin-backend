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
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/CrashGame.png',
        enabled: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        game_id: DEFAULT_GAME_ID.DICE,
        name: GAMES.DICE,
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/DiceGame.png',
        enabled: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        game_id: DEFAULT_GAME_ID.BLACKJACK,
        name: GAMES.BLACKJACK,
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/BlackjackGame.png',
        enabled: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        game_id: DEFAULT_GAME_ID.ROULETTE,
        name: GAMES.ROULETTE,
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/RouletteGame.png',
        enabled: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('game_images', null, {})
  }
})
