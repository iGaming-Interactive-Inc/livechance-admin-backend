import { Sequelize } from 'sequelize'

export default (sequelize) => {
  const StreamResult = sequelize.define(
    'StreamResult',
    {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      taskId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'mod_tasks', key: 'id' },
        onDelete: 'CASCADE'
      },
      riskLevel: {
        type: Sequelize.ENUM('PASS', 'REVIEW', 'REJECT'),
        allowNull: false,
        comment: 'Content risk level: PASS (no action), REVIEW (escalate), REJECT (block)'
      },
      resultType: {
        type: Sequelize.ENUM('AUDIO', 'VIDEO', 'TEXT'),
        allowNull: false,
        comment: 'Type of content flagged'
      },
      flaggedText: {
        type: Sequelize.TEXT,
        comment: 'Text description of flagged content'
      },
      audioUrl: {
        type: Sequelize.STRING,
        comment: 'URL to flagged audio file'
      },
      frameUrl: {
        type: Sequelize.STRING,
        comment: 'URL to flagged video frame'
      },
      businessLabels: {
        type: Sequelize.JSONB,
        defaultValue: {},
        comment: 'ZEGOCLOUD business labels and metadata'
      },
      fullDetails: {
        type: Sequelize.JSONB,
        defaultValue: {},
        comment: 'Complete response from ZEGOCLOUD'
      }
    },
    {
      tableName: 'stream_results',
      timestamps: true,
      underscored: true,
      createdAt: 'created_at',
      updatedAt: false,
      indexes: [
        { fields: ['task_id'] },
        { fields: ['risk_level'] },
        { fields: ['result_type'] },
        { fields: ['created_at'] }
      ]
    }
  )

  StreamResult.associate = (models) => {
    StreamResult.belongsTo(models.ModTask, { foreignKey: 'taskId', as: 'task' })
    StreamResult.hasMany(models.ModerationAction, { foreignKey: 'resultId', as: 'actions' })
  }

  return StreamResult
}
