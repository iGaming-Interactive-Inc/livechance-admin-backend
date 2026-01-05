import { StatusCodes } from 'http-status-codes'

// common errors for all the backend services

export const RequestInputValidationErrorType = {
  name: 'RequestInputValidationError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Please check the request data',
  errorCode: 3001
}

export const ResponseValidationErrorType = {
  name: 'ResponseInputValidationError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: false,
  description: 'Response validation failed please refer json schema of response',
  errorCode: 3002
}

export const SocketRequestInputValidationErrorType = {
  name: 'SocketRequestInputValidationError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Please check the request data',
  errorCode: 3003
}

export const SocketResponseValidationErrorType = {
  name: 'SocketResponseValidationError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: false,
  description: 'Response validation of socket failed please refer json schema of response',
  errorCode: 3004
}

export const InternalServerErrorType = {
  name: 'InternalServerError',
  statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
  isOperational: true,
  description: 'Internal Server Error',
  errorCode: 3005
}

export const InvalidSocketArgumentErrorType = {
  name: 'InvalidSocketArgumentError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Please provide, proper arguments eventName, [payloadObject], and [callback]',
  errorCode: 3006
}

export const LoginFailureErrorType = {
  name: 'LoginFailed',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Email or Password does not match',
  errorCode: 3007
}

export const InvalidCredentialsErrorType = {
  name: 'InvalidCredentials',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Credentials does not match',
  errorCode: 3008
}

export const InvalidTokenErrorType = {
  name: 'InvalidToken',
  statusCode: StatusCodes.UNAUTHORIZED,
  isOperational: true,
  description: 'Either access token not passed or it is expired',
  errorCode: 3009
}

export const InvalidSessionErrorType = {
  name: 'InvalidSession',
  statusCode: StatusCodes.UNAUTHORIZED,
  isOperational: true,
  description: 'User session is not valid, please re-login',
  errorCode: 3010
}

export const InvalidAccessErrorType = {
  name: 'InvalidAccess',
  statusCode: StatusCodes.FORBIDDEN,
  isOperational: true,
  description: 'Permission denied',
  errorCode: 3011
}

export const UserNotExistsErrorType = {
  name: 'UserNotExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User does not exists',
  errorCode: 3012
}

export const InvalidActionErrorType = {
  name: 'InvalidAction',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Invalid action',
  errorCode: 3013
}

export const SessionAlreadyStartedErrorType = {
  name: 'SessionAlreadyStarted',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Session already started',
  errorCode: 3014
}

export const SessionNotStartedErrorType = {
  name: 'SessionNotStarted',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Session not started',
  errorCode: 3015
}

export const SomethingWentWrongErrorType = {
  name: 'SomethingWentWrong',
  statusCode: StatusCodes.FORBIDDEN,
  isOperational: true,
  description: 'Something Went Wrong',
  errorCode: 3016
}

export const LoginTokenRequireErrorType = {
  name: 'LoginTokenRequire',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'OTP required',
  errorCode: 3017
}

export const PlayerAlreadyExistsErrorType = {
  name: 'PlayerAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Player already exists',
  errorCode: 3018
}

export const InvalidVerificationTokenErrorType = {
  name: 'InvalidVerificationToken',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Invalid verification token',
  errorCode: 3019
}

export const EmailNotFoundErrorType = {
  name: 'EmailNotFound',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Email not Found',
  errorCode: 3020
}

export const AdminEmailAlreadyExistsErrorType = {
  name: 'AdminAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Admin already exists with this email and name',
  errorCode: 3021
}

export const AffiliatesAlreadyExistsErrorType = {
  name: 'AffiliatesAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Affiliates already exists',
  errorCode: 3022
}

export const AffiliatesNotExistsErrorType = {
  name: 'AffiliatesNotExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Affiliates not exists',
  errorCode: 3023
}

export const FileUploadFailedErrorType = {
  name: 'FileUploadFailed',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'File Upload Failed',
  errorCode: 3024
}

export const CmsNotExistsErrorType = {
  name: 'CmsNotExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'cms not exists',
  errorCode: 3025
}

export const TransactionNotFoundErrorType = {
  name: 'TransactionNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Transaction not found',
  errorCode: 3026
}

export const WalletNotFoundErrorType = {
  name: 'WalletNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Wallet not found',
  errorCode: 3027
}

export const ReferralBonusNotExixtsErrorType = {
  name: 'ReferralBonusNotExixts',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Referral Bonus Not Exixts',
  errorCode: 3030
}
export const JoiningBonusNotExixtsErrorType = {
  name: 'JoiningBonusNotExixts',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Joining Bonus Not Exixts',
  errorCode: 3031
}

export const UserNotActiveErrorType = {
  name: 'UserNotActive',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Admin is blocked.',
  errorCode: 3032
}

export const PrimaryThemeCannotBeDeletedErrorType = {
  name: 'PrimaryThemeCannotBeDeleted',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Primary theme cannot be deleted',
  errorCode: 3034
}

export const ActiveThemeCannotBeDeletedErrorType = {
  name: 'ActiveThemeCannotBeDeleted',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Active theme cannot be deleted',
  errorCode: 3035
}

export const PrimaryThemeCannotBeUpdatedErrorType = {
  name: 'PrimaryThemeCannotBeUpdated',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Primary theme cannot be updated',
  errorCode: 3036
}

export const PermissionDeniedErrorType = {
  name: 'PermissionDenied',
  statusCode: StatusCodes.NOT_ACCEPTABLE,
  isOperational: true,
  description: 'Permission Denied',
  errorCode: 3037
}

export const AdminRoleAlreadyExistsErrorType = {
  name: 'AdminRoleAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Role already exists',
  errorCode: 3038
}

export const AdminRoleNotExistsErrorType = {
  name: 'AdminRoleNotExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Admin role does not exists',
  errorCode: 3039
}

export const UserNameAlreadyExistsErrorType = {
  name: 'UserNameAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User name already exists',
  errorCode: 3040
}

export const AdminNotExistsErrorType = {
  name: 'AdminNotExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Admin does not exists',
  errorCode: 3041
}

export const GameNotFoundErrorType = {
  name: 'GameNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Game not found',
  errorCode: 3042
}

export const ProviderNotFoundErrorType = {
  name: 'ProviderNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Provider not found',
  errorCode: 3043
}

export const AggregatorNotFoundErrorType = {
  name: 'AggregatorNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Aggregator not found',
  errorCode: 3044
}

export const CasinoTransactionNotFoundErrorType = {
  name: 'CasinoTransactionsNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Casino Transactions not found',
  errorCode: 3045
}

export const SportBettingTransactionNotFoundErrorType = {
  name: 'SportBettingTransactionsNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Sport betting Transactions not found',
  errorCode: 3046
}

export const AxiosErrorType = {
  name: 'AxiosError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Axios Error Type',
  errorCode: 3047
}

export const GameAreAlreadyLoadedErrorType = {
  name: 'GameAreAlreadyLoadedErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Game are already loaded',
  errorCode: 3048
}

export const GameUpdateFailErrorType = {
  name: 'GameUpdateFailErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Game status update failed, please re-try',
  errorCode: 3049
}

export const ProviderUpdateFailErrorType = {
  name: 'ProviderUpdateFailErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Provider status update failed, please re-try',
  errorCode: 3050
}

export const DaysToClearRequired = {
  name: 'DaysToClearRequired',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Days to clear bonus is required',
  errorCode: 3051
}

export const BonusNotExixtsErrorType = {
  name: 'BonusNotExixtsErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Bonus not found',
  errorCode: 3052
}

export const BannerNotExistsErrorType = {
  name: 'BannerNotExistsErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'banner not found',
  errorCode: 3053
}

export const GameImageNotExistsErrorType = {
  name: 'GameImageNotExistsErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'game image not found',
  errorCode: 3054
}

export const WonderGirlNotExistsErrorType = {
  name: 'WonderGirlNotExistsErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'wonder girl not found',
  errorCode: 3055
}

export const FileLimitIsCrossedErrorType = {
  name: 'FileLimitIsCrossedErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'File Limit is Crossed',
  errorCode: 3056
}

export const CasinoGameNotExistsErrorType = {
  name: 'CasinoGameNotExistsErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Casino Game Not Exists',
  errorCode: 3057
}

export const RecordNotFoundErrorType = {
  name: 'RecordNotFound',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Record Not Found',
  errorCode: 3058
}

export const MustBeLessThanOrEqual = {
  name: 'MustBeLessThanOrEqual',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Amount must be less than at least withdraw amount',
  errorCode: 3059
}
export const MustBeGreaterThanOrEqual = {
  name: 'MustBeGreaterThanOrEqual',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Amount must be less than at least withdraw amount',
  errorCode: 3060
}

export const InvalidCoinAddress = {
  name: 'InvalidCoinAddress',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Invalid coin address, must be a valid address',
  errorCode: 3061
}

export const HighRiskAddress = {
  name: 'HighRiskAddress',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'High-risk destination address detected. Request denied.',
  errorCode: 3062
}

export const MustBeIncludedIn = {
  name: 'MustBeIncludedIn',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: '',
  errorCode: 3063
}

export const BadPrecision = {
  name: 'BadPrecision',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Amount precision',
  errorCode: 3064
}

export const OutOfLimits = {
  name: 'OutOfLimits',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Withdrawal limit exceeded.',
  errorCode: 3065
}

export const MustBeGreaterThan = {
  name: 'MustBeGreaterThan',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Withdrawal amount not proceed because fees greater than withdarw amount.',
  errorCode: 3066
}

export const WithdrawRequestNotFoundErrorType = {
  name: 'WithdrawRequestNotFound',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Withdrawal Request not found.',
  errorCode: 3067
}

export const HostNotFoundErrorType = {
  name: 'HostNotFoundErrorType',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Host not found.',
  errorCode: 3068
}

export const EmailNotVerifiedErrorType = {
  name: 'EmailNotVerifiedErrorType',
  statusCode: StatusCodes.UNAUTHORIZED,
  isOperational: true,
  description: 'Email not verified.',
  errorCode: 3069
}

export const InvalidHostErrorType = {
  name: 'InvalidHostErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Host does not exists',
  errorCode: 3070
}
export const UserAlreadyExistsErrorType = {
  name: 'UserAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User already exists',
  errorCode: 3071
}

export const GameIsNotActivatedErrorType = {
  name: 'GameIsNotActivated',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'game is not activated. Please contact Admin',
  errorCode: 3072
}

export const GameIsUnderMaintenanceErrorType = {
  name: 'GameIsUnderMaintenance',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'game is under maintenance',
  errorCode: 3073
}

export const HostIsNotActiveErrorType = {
  name: 'HostIsNotActive',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'host is not active',
  errorCode: 3074
}

export const HostLiveStreamingIsNotActiveErrorType = {
  name: 'HostLiveStreamingIsNotActive',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'host live streaming is not active',
  errorCode: 3075
}

export const HostTipSettleErrorType = {
  name: 'HostTipSettleErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Host has no tip amount to settle',
  errorCode: 3076
}

export const NotFoundErrorType = {
  name: 'NotFoundError',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Requested Data not found',
  errorCode: 3069
}

export const RoleNotAssignedError = {
  name: 'RoleNotAssignedError',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Admin has no role assigned',
  errorCode: 3070
}

export const NoTequityGamesFound = {
  name: 'NoTequityGamesFound',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'No games found from Tequity Originals API.',
  errorCode: 3071
}
