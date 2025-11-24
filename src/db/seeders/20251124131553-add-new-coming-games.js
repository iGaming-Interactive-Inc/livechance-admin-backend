'use strict'

import { DEFAULT_GAME_ID } from '../../libs/constants'

export default {
  async up (queryInterface) {
    await queryInterface.bulkInsert('game_images', [
      {
        game_id: DEFAULT_GAME_ID.ATOMIC_ROULETTE,
        name: 'atomic_roulette',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/AtomicRouletteGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.KENO,
        name: 'keno',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/KenoGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.LIMBO,
        name: 'limbo',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/LimboGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.MINES,
        name: 'mines',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/MinesGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.POKER,
        name: 'poker',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/PokerGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.DIAMOND,
        name: 'diamond',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/DiamondsGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.BACCARAT,
        name: 'baccarat',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/BaccaratGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.COIN_FLIP,
        name: 'coin-flip',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/CoinFlipGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.HILO,
        name: 'hi-lo',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/HiLoGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.PLINKO,
        name: 'plinko',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/PlinkoGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      },
      {
        game_id: DEFAULT_GAME_ID.WHEEL,
        name: 'wheel',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/WheelGame.png',
        enabled: false,
        created_at: new Date('2025-11-17 07:45:01.037+00'),
        updated_at: new Date('2025-11-17 07:45:01.037+00')
      }

    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('game_images', {
      game_id: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
    })
  }
}
