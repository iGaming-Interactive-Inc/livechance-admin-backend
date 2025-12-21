export async function up (queryInterface, Sequelize) {
  await queryInterface.createTable('zego_moderation_violations', {
    id: {
      type: Sequelize.BIGINT,
      autoIncrement: true,
      primaryKey: true
    },
    task_id: {
      type: Sequelize.STRING,
      allowNull: false
    },
    meeting_id: {
      type: Sequelize.STRING,
      allowNull: false
    },
    user_id: {
      type: Sequelize.BIGINT,
      allowNull: false
    },
    risk_level: {
      type: Sequelize.ENUM('PASS', 'REVIEW', 'REJECT'),
      allowNull: false
    },
    risk_type: {
      type: Sequelize.STRING,
      allowNull: true
    },
    business_type: {
      type: Sequelize.STRING,
      allowNull: true
    },
    content_text: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    audio_segment_url: {
      type: Sequelize.STRING,
      allowNull: true
    },
    pre_audio_segment_url: {
      type: Sequelize.STRING,
      allowNull: true
    },
    confidence: {
      type: Sequelize.FLOAT,
      allowNull: true
    },
    segment_timestamp: {
      type: Sequelize.INTEGER,
      allowNull: true
    },
    raw_data: {
      type: Sequelize.JSON,
      allowNull: true
    },
    notification_sent: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    action_taken: {
      type: Sequelize.STRING,
      allowNull: true
    },
    detected_at: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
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

  await queryInterface.addIndex('zego_moderation_violations', ['task_id'])
  await queryInterface.addIndex('zego_moderation_violations', ['meeting_id'])
  await queryInterface.addIndex('zego_moderation_violations', ['user_id'])
  await queryInterface.addIndex('zego_moderation_violations', ['risk_level'])
  await queryInterface.addIndex('zego_moderation_violations', ['notification_sent'])
}

export async function down (queryInterface, Sequelize) {
  await queryInterface.dropTable('zego_moderation_violations')
}
