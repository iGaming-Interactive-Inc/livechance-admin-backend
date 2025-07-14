export default ({
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('live_stream_metadata', {
      id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
      },
      meetingId: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: 'meeting_id'
      },
      hostId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'host_id'
      },
      name: {
        type: DataTypes.STRING,
        allowNull: true
      },
      startTime: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'start_time'
      },
      endTime: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'end_time'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'created_at'
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'updated_at'
      }
    }, { schema: 'public' })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('live_stream_metadata', { schema: 'public' })
  }
})
