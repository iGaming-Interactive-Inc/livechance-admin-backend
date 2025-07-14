import Flatted from 'flatted'
import Logger from '../../libs/logger'
import socketEmitter from '../../libs/socketEmitter'
import { SOCKET_EMITTERS, SOCKET_NAMESPACES } from '../../libs/constants'

/**
 * Announcement Emitter for Emitting things related to the /announcement namespace
 *
 * @export
 * @class AnnouncementEmitter
 */
export default class AnnouncementEmitter {
  static async emitAnnouncement (payload) {
    try {
      payload = Flatted.parse(Flatted.stringify(payload))
      socketEmitter.of(SOCKET_NAMESPACES.ANNOUNCEMENT).emit(SOCKET_EMITTERS.LIVE_ANNOUNCEMENT, { data: payload })
    } catch (error) {
      Logger.info('Error In Emitter', { message: 'Error in Emitter while emitting on User Wallet Balance' })
      Logger.info('Actual Error', { exception: error })
    }
  }
}
