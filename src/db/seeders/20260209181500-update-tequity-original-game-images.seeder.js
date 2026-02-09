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

export default ({
  async up (queryInterface) {
    const transaction = await queryInterface.sequelize.transaction()
    try {
      for (const gameImage of GAME_IMAGES) {
        const existing = await queryInterface.sequelize.query(
          'SELECT 1 FROM "public"."game_images" WHERE name = :name LIMIT 1',
          {
            replacements: { name: gameImage.name },
            type: queryInterface.sequelize.QueryTypes.SELECT,
            transaction
          }
        )

        if (existing.length > 0) {
          await queryInterface.bulkUpdate(
            { tableName: 'game_images', schema: 'public' },
            {
              image_url: gameImage.imageUrl,
              updated_at: new Date()
            },
            { name: gameImage.name },
            { transaction }
          )
        } else {
          await queryInterface.bulkInsert(
            { tableName: 'game_images', schema: 'public' },
            [
              {
                name: gameImage.name,
                image_url: gameImage.imageUrl,
                enabled: true,
                created_at: new Date(),
                updated_at: new Date()
              }
            ],
            { transaction }
          )
        }
      }
      await transaction.commit()
    } catch (err) {
      await transaction.rollback()
      throw err
    }
  },

  async down (queryInterface) {
    const transaction = await queryInterface.sequelize.transaction()
    try {
      for (const gameImage of GAME_IMAGES) {
        await queryInterface.bulkUpdate(
          { tableName: 'game_images', schema: 'public' },
          {
            image_url: null,
            updated_at: new Date()
          },
          { name: gameImage.name },
          { transaction }
        )
      }
      await transaction.commit()
    } catch (err) {
      await transaction.rollback()
      throw err
    }
  }
})
