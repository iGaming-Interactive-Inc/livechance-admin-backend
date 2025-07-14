'use strict';

export default ({
  async up (queryInterface, DataTypes) {
    
    await queryInterface.addColumn('users', 'bet_count', {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue:0
    }, { schema: 'public' })

    await queryInterface.addColumn('users', 'is_live_streaming_active', {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue:false
    }, { schema: 'public' })
  },
  async down (queryInterface, DataTypes) {

    await queryInterface.removeColumn('users', 'bet_count', {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue:0
    }, { schema: 'public' })

    await queryInterface.removeColumn('users', 'is_live_streaming_active', {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue:false
    }, { schema: 'public' })
  }
})
