import ServiceBase from '../../libs/serviceBase'
import redis from '../../libs/redisClient'

/**
 * Provides service to get logged in user
 * @export
 * @class  GetLoggedInUserCountService
 * @extends {ServiceBase}
 */
export default class GetLoggedInUserCountService extends ServiceBase {
  async run () {
    const loggedInUserKeys = await redis.client.keys('UserToken*')
    return { loggedInUser: loggedInUserKeys.length }
  }
}
