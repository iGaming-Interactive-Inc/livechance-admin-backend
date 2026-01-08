'use strict'

import { DEFAULT_GAME_ID } from '../../libs/constants'

export default {
  async up (queryInterface) {
    await queryInterface.bulkUpdate('game_images', { name: 'videopoker' }, { game_id: DEFAULT_GAME_ID.POKER })
    await queryInterface.bulkUpdate('game_images', { name: 'diamonds' }, { game_id: DEFAULT_GAME_ID.DIAMOND })
    await queryInterface.bulkUpdate('game_images', { name: 'hilo' }, { game_id: DEFAULT_GAME_ID.HILO })
  },

  async down (queryInterface) {
    await queryInterface.bulkUpdate('game_images', { name: 'poker' }, { game_id: DEFAULT_GAME_ID.POKER })
    await queryInterface.bulkUpdate('game_images', { name: 'diamond' }, { game_id: DEFAULT_GAME_ID.DIAMOND })
    await queryInterface.bulkUpdate('game_images', { name: 'hi-lo' }, { game_id: DEFAULT_GAME_ID.HILO })
  }
}
