'use strict'

const GAME_IMAGES = [
  {
    name: 'slider',
    imageUrl: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/SliderGame.png'
  },
  {
    name: 'dragonstower',
    imageUrl: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/DragonsTowerGame.png'
  },
  {
    name: 'crosstheroad',
    imageUrl: 'https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Posters/CrossTheRoadGame.png'
  }
]

export default {
  async up (queryInterface) {
    for (const gameImage of GAME_IMAGES) {
      await queryInterface.bulkUpdate(
        'game_images',
        {
          image_url: gameImage.imageUrl,
          updated_at: new Date()
        },
        { name: gameImage.name }
      )

      await queryInterface.sequelize.query(
        `
          INSERT INTO game_images (name, image_url, enabled, created_at, updated_at)
          SELECT :name, :imageUrl, true, NOW(), NOW()
          WHERE NOT EXISTS (
            SELECT 1 FROM game_images WHERE name = :name
          )
        `,
        {
          replacements: {
            name: gameImage.name,
            imageUrl: gameImage.imageUrl
          }
        }
      )
    }
  },

  async down (queryInterface) {
    for (const gameImage of GAME_IMAGES) {
      await queryInterface.bulkUpdate(
        'game_images',
        {
          image_url: null,
          updated_at: new Date()
        },
        {
          name: gameImage.name,
          image_url: gameImage.imageUrl
        }
      )
    }
  }
}
