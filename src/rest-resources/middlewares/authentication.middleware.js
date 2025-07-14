/**
 *
 * @namespace Rest Middleware
 */

import jwt from 'jsonwebtoken'
import config from '../../configs/app.config'
import { getCachedData } from '../../helpers/redis.helpers'
import { InvalidTokenErrorType } from '../../libs/errorTypes'
import { getAdminTokenCacheKey } from '../../utils/admin.utils'

/**
 *
 * @memberof Rest Middleware
 * @export
 * @name authenticationMiddleWare
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */
export default async function authenticationMiddleWare (req, res, next) {
  try {
    const jwtToken = req.headers.authorization?.split(' ')[1]

    if (!jwtToken) {
      next(InvalidTokenErrorType)
    }

    let jwtDecoded = {}

    jwtDecoded = jwt.verify(jwtToken, config.get('jwt.login_token_secret'))

    req.context.auth = jwtDecoded || {}

    const cachedToken = await getCachedData(getAdminTokenCacheKey(jwtDecoded.adminId))

    if (!cachedToken || cachedToken !== jwtToken) {
      next(InvalidTokenErrorType)
    }

    next()
  } catch (err) {
    req.context.logger.error('Error in authenticationMiddleware', {
      message: err.message,
      context: {
        traceId: req?.context?.traceId,
        query: req.query,
        params: req.params,
        body: req.body,
        headers: req.headers
      },
      exception: err
    })

    next(InvalidTokenErrorType)
  }
}
