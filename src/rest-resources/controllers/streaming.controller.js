import { sendResponse } from '../../helpers/response.helpers'
import EndLiveStreamService from '../../services/streaming/endLiveStream.service'
import GetActiveLiveStreamsService from '../../services/streaming/getActiveLiveStreams.service'

export default class StreamingController {
  static async endLiveStream (req, res, next) {
    try {
      const { result, successful, errors } = await EndLiveStreamService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getActiveLiveStreams (req, res, next) {
    try {
      const { result, successful, errors } = await GetActiveLiveStreamsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
