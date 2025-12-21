'use strict'

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const transaction = await queryInterface.sequelize.transaction()

    try {
      // Create mod_tasks table
      await queryInterface.createTable(
        'mod_tasks',
        {
          id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true
          },
          task_id: {
            type: Sequelize.STRING,
            unique: true,
            allowNull: false,
            comment: 'ZEGOCLOUD task ID'
          },
          room_id: {
            type: Sequelize.STRING,
            allowNull: false,
            comment: 'Stream room identifier'
          },
          event_id: {
            type: Sequelize.STRING,
            allowNull: false,
            comment: 'Event identifier'
          },
          status: {
            type: Sequelize.ENUM('running', 'stopped', 'failed', 'completed'),
            defaultValue: 'running',
            allowNull: false
          },
          created_by: {
            type: Sequelize.UUID,
            comment: 'Admin user who started the task'
          },
          started_at: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
          },
          stopped_at: {
            type: Sequelize.DATE
          },
          error_message: {
            type: Sequelize.TEXT,
            comment: 'Error details if task failed'
          },
          created_at: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
          },
          updated_at: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
          }
        },
        {
          transaction,
          comment: 'Tracks ZEGOCLOUD content moderation sessions',
          indexes: [
            { fields: ['task_id'], unique: true },
            { fields: ['room_id'] },
            { fields: ['event_id'] },
            { fields: ['status'] },
            { fields: ['created_at'] }
          ]
        }
      )

      // Create stream_results table
      await queryInterface.createTable(
        'stream_results',
        {
          id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true
          },
          task_id: {
            type: Sequelize.UUID,
            allowNull: false,
            references: { model: 'mod_tasks', key: 'id' },
            onDelete: 'CASCADE'
          },
          risk_level: {
            type: Sequelize.ENUM('PASS', 'REVIEW', 'REJECT'),
            allowNull: false,
            comment: 'Content risk level: PASS (no action), REVIEW (escalate), REJECT (block)'
          },
          result_type: {
            type: Sequelize.ENUM('AUDIO', 'VIDEO', 'TEXT'),
            allowNull: false,
            comment: 'Type of content flagged'
          },
          flagged_text: {
            type: Sequelize.TEXT,
            comment: 'Text description of flagged content'
          },
          audio_url: {
            type: Sequelize.STRING,
            comment: 'URL to flagged audio file'
          },
          frame_url: {
            type: Sequelize.STRING,
            comment: 'URL to flagged video frame'
          },
          business_labels: {
            type: Sequelize.JSONB,
            defaultValue: {},
            comment: 'ZEGOCLOUD business labels and metadata'
          },
          full_details: {
            type: Sequelize.JSONB,
            defaultValue: {},
            comment: 'Complete response from ZEGOCLOUD'
          },
          created_at: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
          }
        },
        {
          transaction,
          comment: 'Stores flagged content results from ZEGOCLOUD',
          indexes: [
            { fields: ['task_id'] },
            { fields: ['risk_level'] },
            { fields: ['result_type'] },
            { fields: ['created_at'] }
          ]
        }
      )

      // Create sensitive_words table
      await queryInterface.createTable(
        'sensitive_words',
        {
          id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true
          },
          word: {
            type: Sequelize.STRING,
            unique: true,
            allowNull: false,
            comment: 'Sensitive word or phrase'
          },
          action: {
            type: Sequelize.ENUM('block', 'replace', 'allow'),
            defaultValue: 'block',
            comment: 'Action to take when word is detected'
          },
          severity: {
            type: Sequelize.ENUM('low', 'medium', 'high', 'critical'),
            defaultValue: 'medium'
          },
          sync_to_zego: {
            type: Sequelize.BOOLEAN,
            defaultValue: false,
            comment: 'Whether to sync this word to ZEGOCLOUD'
          },
          created_at: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
          },
          updated_at: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
          }
        },
        {
          transaction,
          comment: 'Custom sensitive word filter list',
          indexes: [
            { fields: ['word'], unique: true },
            { fields: ['severity'] }
          ]
        }
      )

      // Create moderation_actions table
      await queryInterface.createTable(
        'moderation_actions',
        {
          id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true
          },
          result_id: {
            type: Sequelize.UUID,
            references: { model: 'stream_results', key: 'id' },
            onDelete: 'CASCADE',
            comment: 'Result that triggered the action'
          },
          task_id: {
            type: Sequelize.UUID,
            references: { model: 'mod_tasks', key: 'id' },
            onDelete: 'CASCADE'
          },
          action_type: {
            type: Sequelize.ENUM(
              'mute_user',
              'block_user',
              'stop_stream',
              'escalate',
              'approve',
              'dismiss'
            ),
            allowNull: false,
            comment: 'Type of moderation action taken'
          },
          reason: {
            type: Sequelize.TEXT,
            comment: 'Why the action was taken'
          },
          action_by: {
            type: Sequelize.STRING,
            allowNull: false,
            defaultValue: 'system',
            comment: 'User ID or "system" if automated'
          },
          severity: {
            type: Sequelize.ENUM('low', 'medium', 'high', 'critical'),
            defaultValue: 'medium'
          },
          created_at: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
          }
        },
        {
          transaction,
          comment: 'Audit trail of moderation actions taken',
          indexes: [
            { fields: ['result_id'] },
            { fields: ['task_id'] },
            { fields: ['action_type'] },
            { fields: ['action_by'] },
            { fields: ['created_at'] }
          ]
        }
      )

      await transaction.commit()
    } catch (error) {
      await transaction.rollback()
      throw error
    }
  },

  down: async (queryInterface) => {
    const transaction = await queryInterface.sequelize.transaction()

    try {
      await queryInterface.dropTable('moderation_actions', { transaction })
      await queryInterface.dropTable('sensitive_words', { transaction })
      await queryInterface.dropTable('stream_results', { transaction })
      await queryInterface.dropTable('mod_tasks', { transaction })
      await transaction.commit()
    } catch (error) {
      await transaction.rollback()
      throw error
    }
  }
}
