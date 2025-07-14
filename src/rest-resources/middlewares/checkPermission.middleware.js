import { PermissionDeniedErrorType } from '../../libs/errorTypes'
import { PERMISSION_TYPE, REQUEST_TYPE } from '../../libs/permissions'

export const checkPermission = async (req, res, next) => {
  try {
    const url = req.originalUrl.split('?').slice(0, 1).toString()
    // Getting endpoint
    const endPoint = url.split('/').slice(-2).join('/').toString()

    // Getting Action
    let action = REQUEST_TYPE[req.method]

    // Mapping endpoint to module
    const module = PERMISSION_TYPE.aliases[endPoint]

    let hasPermission = false

    const {
      dbModels: {
        AdminUser: AdminUserModel,
        AdminRole: AdminRoleModel
      },
      auth: { adminId },
      sequelizeTransaction
    } = req.context

    const adminDetails = await AdminUserModel.findByPk(adminId, {
      attributes: ['permission'],
      include: { model: AdminRoleModel, as: 'role' },
      transaction: sequelizeTransaction
    })

    // To merge Role permission and extra permission given to user
    const permissions = { ...adminDetails.role?.permission, ...adminDetails?.permission }

    // Update Action
    if (endPoint.endsWith('update-status')) action = REQUEST_TYPE.TOGGLE

    hasPermission = permissions?.[module]?.includes(action)

    if (hasPermission) return next()

    return next(PermissionDeniedErrorType)
  } catch {
    return next(PermissionDeniedErrorType)
  }
}
