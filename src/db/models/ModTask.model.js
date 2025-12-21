import { Sequelize } from 'sequelize'

export default (sequelize) => {
  const ModTask = sequelize.define(
    'ModTask',
    {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      taskId: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false,
        comment: 'ZEGOCLOUD task ID'
      },
      roomId: {
        type: Sequelize.STRING,
        allowNull: false,
        comment: 'Stream room identifier'
      },
      eventId: {
        type: Sequelize.STRING,
        allowNull: false,
        comment: 'Event identifier'
      },
      status: {
        type: Sequelize.ENUM('running', 'stopped', 'failed', 'completed'),
        defaultValue: 'running',
        allowNull: false
      },
      createdBy: {
        type: Sequelize.UUID,
        comment: 'Admin user who started the task'
      },
      startedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      stoppedAt: {
        type: Sequelize.DATE
      },
      errorMessage: {
        type: Sequelize.TEXT,
        comment: 'Error details if task failed'
      }
    },
    {
      tableName: 'mod_tasks',
      timestamps: true,
      underscored: true,
      indexes: [
        { fields: ['task_id'], unique: true },
        { fields: ['room_id'] },
        { fields: ['event_id'] },
        { fields: ['status'] },
        { fields: ['created_at'] }
      ]
    }
  )

  ModTask.associate = (models) => {
    ModTask.hasMany(models.StreamResult, { foreignKey: 'taskId', as: 'results' })
    ModTask.hasMany(models.ModerationAction, { foreignKey: 'taskId', as: 'actions' })
  }

  return ModTask
}
