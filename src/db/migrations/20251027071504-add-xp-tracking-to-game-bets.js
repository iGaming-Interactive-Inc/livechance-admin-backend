'use strict'

export default {
  async up (queryInterface, DataTypes) {
    const tables = [
      'roulette_game_bets',
      'atomic_roulette_bets',
      'crash_game_bets',
      'dice_game_bets',
      'blackjack_game_bets'
    ]

    for (const table of tables) {
      await queryInterface.addColumn(table, 'xp_earned', {
        type: DataTypes.DECIMAL(20, 8),
        allowNull: true,
        defaultValue: 0
      })

      await queryInterface.addColumn(table, 'xp_processed_at', {
        type: DataTypes.DATE,
        allowNull: true
      })
    }
  },

  async down (queryInterface, DataTypes) {
    const tables = [
      'roulette_game_bets',
      'atomic_roulette_bets',
      'crash_game_bets',
      'dice_game_bets',
      'blackjack_game_bets'
    ]

    for (const table of tables) {
      await queryInterface.removeColumn(table, 'xp_earned')
      await queryInterface.removeColumn(table, 'xp_processed_at')
    }
  }
}
