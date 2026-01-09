'use strict'

import { DEFAULT_GAME_ID } from '../../libs/constants'

export async function up (queryInterface) {
  // Poker → videopoker
  await queryInterface.bulkUpdate(
    { tableName: 'game_images', schema: 'public' },
    { name: 'videopoker' },
    { game_id: DEFAULT_GAME_ID.POKER }
  )

  // Diamond → diamonds
  await queryInterface.bulkUpdate(
    { tableName: 'game_images', schema: 'public' },
    { name: 'diamonds' },
    { game_id: DEFAULT_GAME_ID.DIAMOND }
  )

  // Hilo → hilo
  await queryInterface.bulkUpdate(
    { tableName: 'game_images', schema: 'public' },
    { name: 'hilo' },
    { game_id: DEFAULT_GAME_ID.HILO }
  )
}

export async function down (queryInterface) {
  // Revert videopoker → poker
  await queryInterface.bulkUpdate(
    { tableName: 'game_images', schema: 'public' },
    { name: 'poker' },
    { game_id: DEFAULT_GAME_ID.POKER }
  )

  // Revert diamonds → diamond
  await queryInterface.bulkUpdate(
    { tableName: 'game_images', schema: 'public' },
    { name: 'diamond' },
    { game_id: DEFAULT_GAME_ID.DIAMOND }
  )

  // Revert hilo → hi-lo
  await queryInterface.bulkUpdate(
    { tableName: 'game_images', schema: 'public' },
    { name: 'hi-lo' },
    { game_id: DEFAULT_GAME_ID.HILO }
  )
}
