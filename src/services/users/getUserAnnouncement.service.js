import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetUserAnnouncementService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        Announcement: AnnouncementModel,
        UserAnnouncement: UserAnnouncementModel
      },
      sequelizeTransaction
    } = this.context

    const { userId } = this.args
    try {
      const userAnnouncementDetails = await UserAnnouncementModel.findAndCountAll({
        where: { userId: userId },
        include: [{
          model: AnnouncementModel,
          required: false,
          as: 'announcement'
        }],
        transaction: sequelizeTransaction
      })

      // if (!userAnnouncementDetails.count <= 0) {
      //   return this.addError('AnnouncementNotFoundErrorType')
      // }
      return (userAnnouncementDetails)
    } catch (e) {
      console.log(e)
    }
  }
}
