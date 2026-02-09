'use strict'

import { DEFAULT_GAME_ID } from '../../libs/constants'

export default {
  async up (queryInterface) {
    await queryInterface.bulkInsert('game_images', [
      {
        game_id: DEFAULT_GAME_ID.slider,
        name: 'slider',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/SliderGame.png',
        enabled: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        game_id: DEFAULT_GAME_ID.dragonstower,
        name: 'dragonstower',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/DragonsTowerGame.png',
        enabled: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        game_id: DEFAULT_GAME_ID.crosstheroad,
        name: 'crosstheroad',
        image_url: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/CrossTheRoadGame.png',
        enabled: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('game_images', {
      game_id: [
        DEFAULT_GAME_ID.slider,
        DEFAULT_GAME_ID.dragonstower,
        DEFAULT_GAME_ID.crosstheroad
      ]
    })
  }
}
