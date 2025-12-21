import { Sequelize } from 'sequelize'

export default (sequelize) => {
  const SensitiveWord = sequelize.define(
    'SensitiveWord',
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
      syncToZego: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        comment: 'Whether to sync this word to ZEGOCLOUD'
      }
    },
    {
      tableName: 'sensitive_words',
      timestamps: true,
      underscored: true,
      indexes: [
        { fields: ['word'], unique: true },
        { fields: ['severity'] }
      ]
    }
  )

  return SensitiveWord
}
