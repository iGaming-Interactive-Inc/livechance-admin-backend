import { sendResponse } from '../../helpers/response.helpers'
import DownloadTransactionsService from '../../services/transaction/downloadTransactions.service'
import GetAllCustomGameTransactionService from '../../services/transaction/getAllCustomGameTransaction.service'
import GetAllPaymentTransactionsService from '../../services/transaction/getAllPaymentTransaction.service'
import GetAllUserAtomicRouletteTransactions from '../../services/transaction/getAllUserAtomicRouletteTransactions.service'

/**
 * Transaction Controller for handling all the request of /transaction path
 *
 * @export
 * @class TransactionController
 */
export default class TransactionController {
  /**
   * Controller method to fetch all transactions for request on /withdraw-request path
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof TransactionController
   */
  static async getAllTransactions (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllCustomGameTransactionService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
 * Controller method to fetch all transactions for request on /download-transactions path
 *
 * @static
 * @param {object} req - object contains all the request params sent from the client
 * @param {object} res - object contains all the response params sent to the client
 * @param {function} next - function to execute next middleware
 * @memberof TransactionController
 */
  static async downloadTransactions (req, res, next) {
    try {
      const { result, successful, errors } = await DownloadTransactionsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Controller method to fetch all gogopay transactions
   *
   * @static
   * @param {object} req - object contains all the request params sent from the client
   * @param {object} res - object contains all the response params sent to the client
   * @param {function} next - function to execute next middleware
   * @memberof TransactionController
   */
  static async getAllPaymentTransactions (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllPaymentTransactionsService.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getAllUserAtomicRouletteTransactions (req, res, next) {
    try {
      const { result, successful, errors } = await GetAllUserAtomicRouletteTransactions.execute(req.query, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
