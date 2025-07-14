'use strict'

export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('casino_game', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        primaryKey: true,
        allowNull: false
      },
      uuid: {
        allowNull: true,
        type: DataTypes.UUID
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      image: {
        type: DataTypes.STRING,
        allowNull: true
      },
      gameCategoryId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'game_category',
          key: 'id'
        },
        field: 'game_category_id'
      },
      gameName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'game_name'
      },
      gameCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'game_code'
      },
      hasDemo: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: 'has_demo'
      },
      similarGameCategory: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'similar_game_category'
      },
      providerId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'provider_id'
      },
      gameAggregatorId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'game_aggregator_id'
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      rtp: {
        type: DataTypes.STRING,
        allowNull: true
      },
      volatility: {
        type: DataTypes.BIGINT,
        allowNull: true
      },
      hitRatio: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'hit_ratio'
      },
      features: {
        type: DataTypes.JSONB,
        allowNull: true
      },
      themes: {
        type: DataTypes.JSONB,
        allowNull: true
      },
      bonusTypes: {
        type: DataTypes.JSONB,
        allowNull: true,
        field: 'bonus_types'
      },
      releaseDate: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'release_date'
      },
      deprecationDate: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'deprecation_date'
      },
      sortOrder: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'sort_order'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'updated_at'
      }
    }, { schema: 'public' })

    await queryInterface.addIndex('casino_game', ['game_code'], {
      name: 'index_casino_game_on_game_code'
    })
  },
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('casino_game', { schema: 'public' })
  }
})
