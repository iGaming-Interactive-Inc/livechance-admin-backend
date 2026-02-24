// Request Type maps admin's action to permission
export const REQUEST_TYPE = {
  GET: 'R',
  POST: 'C',
  PUT: 'U',
  DELETE: 'D',
  TOGGLE: 'T'
}

// Endpoint to Module mapper
export const PERMISSION_TYPE = {
  Dashboard: 'Dashboard',
  PlayerManagement: 'PlayerManagement',
  SystemManagement: 'SystemManagement',

  aliases: {
    // Dashboard
    'dashboard/player-report': 'Dashboard',
    'dashboard/financial-report': 'Dashboard',
    'dashboard/pnl-report': 'Dashboard',

    // Player Management
    'users/list': 'PlayerManagement',
    'users/update': 'PlayerManagement',
    'users/details': 'PlayerManagement',
    'users/update-status': 'PlayerManagement',
    'users/update-whitelist': 'PlayerManagement',
    'users/update-withdraw-block': 'PlayerManagement',
    'users/create': 'PlayerManagement',
    'users/login-log': 'PlayerManagement',
    'users/online-users': 'PlayerManagement',

    // System Management
    'admins/create': 'SystemManagement',
    'admins/list': 'SystemManagement',
    'admins/update': 'SystemManagement',
    'admins/details': 'SystemManagement',
    'admins/update-status': 'SystemManagement',
    'admins/create-role': 'SystemManagement',
    'admins/roles': 'SystemManagement',
    'admins/update-role': 'SystemManagement',
    'admins/login-logs': 'SystemManagement',
    // iBankroll Logs
    'ibankroll/kafka-logs': 'SystemManagement',
    'kafka-logs/download': 'SystemManagement',
    'ibankroll/transaction-logs': 'SystemManagement',
    'transaction-logs/download': 'SystemManagement'
  }
}

// Permission Object
export const PERMISSIONS = {
  Dashboard: ['R'],
  PlayerManagement: ['C', 'R', 'U', 'T'],
  SystemManagement: ['C', 'R', 'U', 'T']
}
