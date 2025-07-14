import { sendResponse } from '../../helpers/response.helpers'
import GetFeedbacksService from '../../services/feedback/getFeedbacks.service'

/**
 * Feedback Controller for handling all the request of /get-feedbacks
 *
 * @export
 * @class FeedbackController
 */
export default class FeedbackController {
  /**
   * Controller method to fetch all feedback details
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof FeedbackController
   */
  static async getFeedbacksService (req, res, next) {
    try {
      const { result, successful, errors } = await GetFeedbacksService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
