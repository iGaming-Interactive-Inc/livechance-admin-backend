'use strict'

export default {
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('users', 'level', {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1
    })

    await queryInterface.addColumn('users', 'current_xp', {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0
    })

    await queryInterface.addColumn('users', 'next_level_xp', {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 1000
    })

    await queryInterface.addColumn('users', 'lifetime_xp', {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0
    })

    await queryInterface.addColumn('users', 'rake_back_percentage', {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0
    })

    await queryInterface.addColumn('users', 'total_rake_back_earned', {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.removeColumn('users', 'level')
    await queryInterface.removeColumn('users', 'current_xp')
    await queryInterface.removeColumn('users', 'next_level_xp')
    await queryInterface.removeColumn('users', 'lifetime_xp')
    await queryInterface.removeColumn('users', 'rake_back_percentage')
    await queryInterface.removeColumn('users', 'total_rake_back_earned')
  }
}
