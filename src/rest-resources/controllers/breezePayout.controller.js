import { sendResponse } from '../../helpers/response.helpers'
import ListBreezePayoutsService from '../../services/breezePayouts/listBreezePayouts.service'
import ReleasePayoutService from '../../services/breezePayouts/releasePayout.service'
import DeclinePayoutService from '../../services/breezePayouts/declinePayout.service'

export default class BreezePayoutController {
  static async listPayouts (req, res, next) {
    try {
      const { result, successful, errors } = await ListBreezePayoutsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async releasePayout (req, res, next) {
    try {
      const { result, successful, errors } = await ReleasePayoutService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async declinePayout (req, res, next) {
    try {
      const { result, successful, errors } = await DeclinePayoutService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
