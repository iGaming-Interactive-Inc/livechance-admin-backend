export async function up (queryInterface, Sequelize) {
  await queryInterface.createTable('zego_content_moderations', {
    id: {
      type: Sequelize.BIGINT,
      autoIncrement: true,
      primaryKey: true
    },
    task_id: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    meeting_id: {
      type: Sequelize.STRING,
      allowNull: false
    },
    user_id: {
      type: Sequelize.BIGINT,
      allowNull: false
    },
    status: {
      type: Sequelize.ENUM('ACTIVE', 'STOPPED', 'COMPLETED'),
      allowNull: false,
      defaultValue: 'ACTIVE'
    },
    risk_types: {
      type: Sequelize.JSON,
      allowNull: false,
      defaultValue: ['EROTIC', 'DIRTY', 'POLITY', 'BAN', 'VIOLENT', 'ADVERT', 'MOAN', 'AUDIOPOLITICAL', 'ANTHEN', 'BANDAUDIO']
    },
    business_types: {
      type: Sequelize.JSON,
      allowNull: true
    },
    is_mixing_enabled: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    started_at: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    stopped_at: {
      type: Sequelize.DATE,
      allowNull: true
    },
    notes: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    created_at: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    updated_at: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    }
  })

  await queryInterface.addIndex('zego_content_moderations', ['task_id'])
  await queryInterface.addIndex('zego_content_moderations', ['meeting_id'])
  await queryInterface.addIndex('zego_content_moderations', ['user_id'])
  await queryInterface.addIndex('zego_content_moderations', ['status'])
}

export async function down (queryInterface, Sequelize) {
  await queryInterface.dropTable('zego_content_moderations')
}
