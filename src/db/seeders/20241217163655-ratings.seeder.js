'use strict'

export async function up (queryInterface) {
  await queryInterface.bulkInsert(
    { tableName: 'ratings', schema: 'public' },
    [
      {
        id: 1,
        ratings: 'G',
        description: 'General audience',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        ratings: 'R',
        description: 'Restricted content',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        ratings: 'X',
        description: 'Explicit content',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]
  )
}

export async function down (queryInterface) {
  await queryInterface.bulkDelete({ tableName: 'ratings', schema: 'public' }, null, {})
}
