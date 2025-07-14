import ServiceBase from '../../libs/serviceBase'
import { PERMISSIONS } from '../../libs/permissions'

/**
 * Provides service to get all permission in system
 * @export
 * @class GetAllPermissionsService
 * @extends {ServiceBase}
 */
export default class GetAllPermissionsService extends ServiceBase {
  async run () {
    return PERMISSIONS
  }
}
