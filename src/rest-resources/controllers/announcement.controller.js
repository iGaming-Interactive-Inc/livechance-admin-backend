import { sendResponse } from '../../helpers/response.helpers'
import CreateAnnouncementService from '../../services/announcement/createAnnouncement.service'
import GetAnnouncementService from '../../services/announcement/getAnnouncement.service'
import UpdateAnnouncementService from '../../services/announcement/updateAnnouncement.service'

/**
 * Announcement Controller for handling all the request of /announcement path
 *
 * @export
 * @class AnnouncementController
 */
export default class AnnouncementController {
  /**
   * Controller method for announcement
   *
   * @static
   * @param {object} req - object contains all the request body sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof AnnouncementController
   */
  static async createAnnouncement (req, res, next) {
    try {
      const { result, successful, errors } = await CreateAnnouncementService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async updateAnnouncement (req, res, next) {
    try {
      console.log(req.body, '-------req.body----')
      console.log(req.context, '-------req.context----')

      const { result, successful, errors } = await UpdateAnnouncementService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      console.log(error, '------error-----')

      next(error)
    }
  }

  static async getAnnouncement (req, res, next) {
    try {
      const { result, successful, errors } = await GetAnnouncementService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
