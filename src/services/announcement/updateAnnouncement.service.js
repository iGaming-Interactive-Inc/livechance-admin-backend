import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
// import AnnouncementEmitter from '../../socket-resources/emitters/announcement.emitter'
import AnnouncementEmitter from '../../socket-resources/emitters/announcement.emitter'

const schema = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    status: { type: 'boolean' },
    description: { type: 'string' },
    id: { type: 'number' },
    isPinned: { type: 'boolean' }
  },
  required: ['id']
}

const constraints = ajv.compile(schema)

export default class UpdateAnnouncementService extends ServiceBase {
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
    console.log(this.context, '----------this.context')

    const { title, status, description, id, isPinned } = this.args
    console.log(this.args, '--------this.args')

    const updateAnnouncement = {
      title,
      description,
      status,
      isPinned,
      updatedBy: adminId
    }
    console.log(updateAnnouncement, '-------updateAnnouncement----')

    const announcement = await AnnouncementModel.findByPk(id)
    console.log(announcement, '-------announcement----')

    if (!announcement) this.addError('AnnouncementNotFoundErrorType')

    const updatedData = await announcement.update(updateAnnouncement, { transaction: sequelizeTransaction })

    // Emitter for edited announcement
    AnnouncementEmitter.emitAnnouncement(
      {
        id: updatedData.id,
        title: updatedData.title,
        description: updatedData.description,
        status: updatedData.status,
        isPinned: updatedData.isPinned,
        createdAt: updatedData.createdAt,
        updatedAt: updatedData.updatedAt
      }
    )
    return { message: 'Announcement updated successfully', updatedData }
  }
}
