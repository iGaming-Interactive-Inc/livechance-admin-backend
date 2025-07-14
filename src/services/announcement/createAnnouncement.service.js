import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import AnnouncementEmitter from '../../socket-resources/emitters/announcement.emitter'

const schema = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    status: { type: 'boolean' },
    description: { type: 'string' },
    isPinned: { type: 'boolean' }
  },
  required: ['description', 'title']
}

const constraints = ajv.compile(schema)

export default class CreateAnnouncementService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Announcement: AnnouncementModel
      },
      auth: { adminId },
      sequelizeTransaction
    } = this.context

    const { title, status, description, isPinned } = this.args

    const createAnnouncement = {
      title,
      description,
      status,
      isPinned,
      createdBy: adminId,
      updatedBy: adminId
    }

    const newAnnouncement = await AnnouncementModel.create(createAnnouncement,
      { transaction: sequelizeTransaction })

    if (status) {
      AnnouncementEmitter.emitAnnouncement(
        {
          id: newAnnouncement.id,
          title,
          description,
          isPinned,
          status: newAnnouncement.status,
          createdAt: newAnnouncement.createdAt,
          updatedAt: newAnnouncement.updatedAt
        }
      )
    }

    return { message: 'Announcement created successfully', newAnnouncement }
  }
}
