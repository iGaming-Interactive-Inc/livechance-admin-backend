import axios from 'axios'
import config from '../../configs/app.config'
import { createHMACSignature } from '../../helpers/encryption.helpers'
import { DEFAULT_GAME_ID } from '../../libs/constants'
import ServiceBase from '../../libs/serviceBase'

/**
 * Service to restart the Atomic Roulette game during live streaming
 * Handles validation and communicates with the game engine microservice
 *
 * @export
 * @class RestartAtomicRouletteService
 * @extends {ServiceBase}
 *
 * @example
 * const result = await RestartAtomicRouletteService.execute(
 *   { userId: 'host123', isLiveStreamingActive: true, meetingId: 'meeting456' },
 *   context
 * )
 * // Returns: { success: 'true' } or error
 */
export default class RestartAtomicRouletteService extends ServiceBase {
  /**
   * Main execution method that restarts the atomic roulette game
   *
   * Validation Steps:
   * 1. Check if live streaming is currently active
   * 2. Verify game setting exists in database
   * 3. Confirm game is activated in system
   * 4. Confirm game status is enabled
   * 5. Ensure game is not under maintenance
   *
   * Execution Steps:
   * 1. Create HMAC signature for request authentication
   * 2. POST restart request to game engine microservice
   * 3. Return success response or error
   *
   * @async
   * @returns {Promise<{success: string}>} Success response or error
   */
  async run () {
    // Extract database models from context
    const { dbModels: { Game: GameModel, GameSetting: GameSettingModel } } = this.context
    const { userId, isLiveStreamingActive, meetingId } = this.args
    const gameId = DEFAULT_GAME_ID.ATOMIC_ROULETTE

    // Validation: Live streaming must be active to restart game
    if (!isLiveStreamingActive) return this.addError('HostLiveStreamingIsNotActiveErrorType')

    // Fetch game setting and status information
    const gameSettingDetail = await GameSettingModel.findOne({
      attributes: ['isActive', 'maintenanceMode'],
      include: [{
        attributes: ['status'],
        model: GameModel,
        as: 'gameDetails'
      }],
      where: { gameId }
    })

    // Validation: Game must exist
    if (!gameSettingDetail) return this.addError('GameNotFoundErrorType')
    // Validation: Game must be activated
    if (!gameSettingDetail.isActive) return this.addError('GameIsNotActivatedErrorType')
    // Validation: Game status must be enabled
    if (!gameSettingDetail.gameDetails.status) return this.addError('GameIsNotActivatedErrorType')
    // Validation: Game cannot be under maintenance
    if (gameSettingDetail.maintenanceMode) return this.addError('GameIsUnderMaintenanceErrorType')

    // Prepare data for game engine request
    const data = { userId, meetingId }
    try {
      // Create HMAC signature for secure communication with game engine
      const signature = createHMACSignature(
        data,
        config.get('game_engine_request_validation_security_key')
      )

      // Send restart request to game engine microservice
      await axios.post(
        `${config.get('game_engine_url')}/atomic-roulette/restart`,
        data,
        {
          headers: { 'x-request-sign': signature }
        }
      )
    } catch (error) {
      // Log error for debugging and return generic error message
      console.log(' ~ RestartAtomicRouletteService ~ run ~ error:', error)
      return this.addError('SomethingWentWrongErrorType', 'Something Went Wrong')
    }

    // Return success response
    return { success: 'true' }
  }
}
