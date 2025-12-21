import { Sequelize } from 'sequelize'

export default (sequelize) => {
  const ModerationAction = sequelize.define(
    'ModerationAction',
    {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      resultId: {
        type: Sequelize.UUID,
        references: { model: 'stream_results', key: 'id' },
        onDelete: 'CASCADE',
        comment: 'Result that triggered the action'
      },
      taskId: {
        type: Sequelize.UUID,
        references: { model: 'mod_tasks', key: 'id' },
        onDelete: 'CASCADE'
      },
      actionType: {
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
      actionBy: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'system',
        comment: 'User ID or "system" if automated'
      },
      severity: {
        type: Sequelize.ENUM('low', 'medium', 'high', 'critical'),
        defaultValue: 'medium'
      }
    },
    {
      tableName: 'moderation_actions',
      timestamps: true,
      underscored: true,
      createdAt: 'created_at',
      updatedAt: false,
      indexes: [
        { fields: ['result_id'] },
        { fields: ['task_id'] },
        { fields: ['action_type'] },
        { fields: ['action_by'] },
        { fields: ['created_at'] }
      ]
    }
  )

  ModerationAction.associate = (models) => {
    ModerationAction.belongsTo(models.ModTask, { foreignKey: 'taskId', as: 'task' })
    ModerationAction.belongsTo(models.StreamResult, { foreignKey: 'resultId', as: 'result' })
  }

  return ModerationAction
}
