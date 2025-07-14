import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'
import AnnouncementEmitter from '../../socket-resources/emitters/announcement.emitter'

const schema = {
  type: 'object',
  properties: {
    announcementId: { type: 'string' },
    status: { type: 'boolean' },
    userId: { type: 'string' }
  },
  required: ['announcementId', 'userId']
}

const constraints = ajv.compile(schema)

export default class CreateUserAnnouncementService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        UserAnnouncement: UserAnnouncementModel,
        Announcement: AnnouncementModel
      },
      sequelizeTransaction
    } = this.context

    const { userId, announcementId, status } = this.args

    const createAnnouncement = {
      userId,
      announcementId,
      status
    }

    const newAnnouncement = await UserAnnouncementModel.create(createAnnouncement,
      { transaction: sequelizeTransaction })

    const announcementDetails = await AnnouncementModel.findAll({
      where: { id: announcementId },
      transaction: sequelizeTransaction
    })

    if (status) {
      AnnouncementEmitter.emitAnnouncement(
        {
          id: announcementDetails.id,
          title: announcementDetails.title,
          description: announcementDetails.description,
          isPinned: announcementDetails.isPinned,
          status: announcementDetails.status,
          createdAt: announcementDetails.createdAt,
          updatedAt: announcementDetails.updatedAt
        }
      )
    }

    return { message: 'Announcement created successfully', newAnnouncement }
  }
}
