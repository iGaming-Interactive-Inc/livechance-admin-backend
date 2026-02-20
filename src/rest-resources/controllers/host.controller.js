import { sendResponse } from '../../helpers/response.helpers'
import AddMoneyToWalletService from '../../services/host/addMoneyToWallet.service'
import CreateHostService from '../../services/host/createHost.service'
import DeleteStreamService from '../../services/host/deleteStream.service'
import GetAllSettleHostTipTransactionService from '../../services/host/getAllSettleTipTransaction.service'
import GetHostDetailsService from '../../services/host/getHostDetails.service'
import GetAllHostTipTransactionService from '../../services/host/getHostTipTransaction.service'
import GetAllHostTransactionService from '../../services/host/getHostTransaction.service'
import GetListOfHostService from '../../services/host/getListOfHost.service'
import GetTotalTipService from '../../services/host/getTotalTip.service'
import ListVideoService from '../../services/host/listVideo.service'
import HostLoginService from '../../services/host/login.service'
import PublishLiveStreamService from '../../services/host/publishLiveStream.service'
import SettleTipToWalletService from '../../services/host/settleTipAmount.service'
import StartStreamService from '../../services/host/startStream.service'
import UpdateHostDetailsService from '../../services/host/updateHostDetails.service'
import UploadVideoToS3Service from '../../services/host/uploadVideoToS3.service'
import GetOnlineHostService from '../../services/host/getOnlineHost.service'
import AddVideoToDirectoryService from '../../services/host/addVideoToDirectory.service'
import ListVideoFromDirectoryService from '../../services/host/listVideoFromDirectory.service'
import DeleteVideoFromDirectoryService from '../../services/host/deleteVideoFromDirectory.service'
import EndLiveStreamService from '../../services/host/endLiveStream.service'
import GetActiveLiveStreamsService from '../../services/host/getActiveLiveStreams.service'
export default class HostController {
  static async createHost (req, res, next) {
    try {
      const { result, successful, errors } = await CreateHostService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async loginHost (req, res, next) {
    try {
      const { result, successful, errors } = await HostLoginService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getHostDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetHostDetailsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getTotalTip (req, res, next) {
    try {
      const { result, successful, errors } = await GetTotalTipService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getListOfHost (req, res, next) {
    try {
      const { result, successful, errors } = await GetListOfHostService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async updateHostDetails (req, res, next) {
    try {
      const { result, successful, errors } = await UpdateHostDetailsService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async publishLiveStream (req, res, next) {
    try {
      const { result, successful, errors } = await PublishLiveStreamService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getHostTransaction (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllHostTransactionService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getHostTipTransaction (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllHostTipTransactionService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async addMoneyToWallet (req, res, next) {
    try {
      const { result, successful, errors } = await AddMoneyToWalletService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async uploadVideoToS3 (req, res, next) {
    try {
      const { result, successful, errors } = await UploadVideoToS3Service.execute({ ...req.body, videoFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async listVideo (req, res, next) {
    try {
      const { result, successful, errors } = await ListVideoService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async startStream (req, res, next) {
    try {
      const { result, successful, errors } = await StartStreamService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async deleteStream (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteStreamService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getOnlineHostDetails (req, res, next) {
    try {
      const { result, successful, errors } = await GetOnlineHostService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getAllSettleHostTipTransaction (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllSettleHostTipTransactionService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async SettleHostTipTransaction (req, res, next) {
    try {
      const { result, successful, errors } = await SettleTipToWalletService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async addVideoToDirectory (req, res, next) {
    try {
      const { result, successful, errors } = await AddVideoToDirectoryService.execute({ ...req.body, videoFile: req.files?.[0] }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async listVideoFromDirectory (req, res, next) {
    try {
      const { result, successful, errors } = await ListVideoFromDirectoryService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async deleteVideoFromDirectory (req, res, next) {
    try {
      const { result, successful, errors } = await DeleteVideoFromDirectoryService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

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
