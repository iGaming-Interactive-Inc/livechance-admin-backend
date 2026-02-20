// SOCKET RELATED
export const SOCKET_NAMESPACES = {
  DEMO: '/demo'
}

export const SOCKET_EMITTERS = {
  DEMO_HELLO_WORLD: SOCKET_NAMESPACES.DEMO + '/helloWorld'
}

export const SOCKET_LISTENERS = {
  DEMO_HELLO_WORLD: SOCKET_NAMESPACES.DEMO + '/helloWorld'
}

export const SOCKET_ROOMS = {
  DEMO_USER: SOCKET_NAMESPACES.DEMO + '/demo' // append id of the demo like this /demo:1 for one to one
}
// SOCKET RELATED

export const MARK_SESSION_ACTION = {
  SessionStart: 'SessionStart',
  SessionEnd: 'SessionEnd'
}

// used for ajv schema validation
export const MARK_SESSION_ACTION_OPTIONS = [
  'SessionStart',
  'SessionEnd'
]

export const TRANSACTION_TYPES = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
  REFUND: 'refund',
  BET: 'bet',
  WIN: 'win',
  ROLLBACK: 'rollback',
  DEBIT: 'debit',
  CREDIT: 'credit',
  MANUAL_DEPOSIT: 'manual_deposit',
  MANUAL_WITHDRAW: 'manual_withdraw',
  CREDIT_USER_BET_ON_HOST_BOARD: 'credit_user_bet_on_host_board',
  DEPOSIT_MONEY_TO_WALLET: 'deposit_money_to_wallet',
  SETTLE_TIP_MONEY: 'tip_settlement',
  ENTRY_FEE: 'entry_fee',
  HOST_COMPENSATION: 'host_compensation',
  STREAMER_REFERRAL_COMMISSION: 'streamer_referral_commission'
}

export const BONUS_STATUS = {
  ACTIVE: 'active',
  CLAIMED: 'claimed',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
  FORFEIT: 'forfeit',
  READY_TO_CLAIM: 'readyToClaim'
}

export const WITHDRAW_REQUEST_STATUS = {
  PENDING: 'pending',
  CANCELLED: 'cancelled',
  REJECTED: 'rejected',
  APPROVED: 'approved'
}

export const SUBSCRIPTION_CHANNEL = {
  SEPARATOR: '_',
  USER_WALLET_BALANCE: 'USER_WALLET_BALANCE',
  MY_BETS: 'MY_BETS',
  ALL_BETS: 'ALL_BETS',
  HIGH_ROLLER_BETS: 'HIGH_ROLLER_BETS',
  CRASH_GAME_TIMER: 'CRASH_GAME_TIMER',
  CRASH_GAME_GRAPH_TIMER: 'CRASH_GAME_GRAPH_TIMER',
  CRASH_GAME_ROUND_STARTED: 'CRASH_GAME_ROUND_STARTED',
  CRASH_GAME_ROUND_BETTING_ON_HOLD: 'CRASH_GAME_ROUND_BETTING_ON_HOLD',
  CRASH_GAME_ROUND_STOPPED: 'CRASH_GAME_ROUND_STOPPED',
  CRASH_GAME_PLACED_BETS: 'CRASH_GAME_PLACED_BETS',
  JACKPOT: 'JACKPOT'
}

export const DEPOSIT_BONUS_TRANSACTION_STATUS = {
  SUCCESS: 'success',
  FAILED: 'failed',
  PENDING: 'pending'
}

export const GAMES = {
  DICE: 'dice',
  CRASH: 'crash',
  BLACKJACK: 'blackjack',
  ROULETTE: 'roulette',
  ATOMIC_ROULETTE: 'atomicRoulette'
}

export const BET_RESULT = {
  WON: 'won',
  LOST: 'lost',
  CANCELLED: 'cancelled',
  PENDING: 'pending',
  PUSH: 'push'
}

export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
  COMPLETED: 'completed',
  PAID: 'paid'
}

export const PAYMENT_METHODS = {
  GAME: 'game',
  COIN_PAYMENT: 'coinPayment',
  BONUS: 'bonus',
  BALANCE_ADJUSTMENT: 'balanceAdjustment',
  SYSTEM: 'system'
}

export const AUTO_RATE = 1.01

export const ALLOWED_FILE_TYPES = ['png', 'tiff', 'tif', 'jpg', 'jpeg']

export const DEFAULT_GAME_ID = {
  CRASH: 1,
  DICE: 2,
  BLACKJACK: 3,
  ROULETTE: 4,
  ATOMIC_ROULETTE: 5,
  KENO: 6,
  LIMBO: 7,
  MINES: 8,
  POKER: 9,
  DIAMOND: 10,
  BACCARAT: 11,
  COIN_FLIP: 12,
  HILO: 13,
  PLINKO: 14,
  WHEEL: 15,
  slider: 16,
  dragonstower: 17,
  crosstheroad: 18
}

export const USER_TYPES = {
  BOT: 'BOT',
  USER: 'USER',
  ADMIN: 'ADMIN',
  INFLUENCER: 'INFLUENCER',
  HOST: 'HOST'
}

export const AFFILIATE_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE'
}

export const EMAIL_TEMPLATE_CATEGORY = {
  WELCOME_ONBOARD: 'WELCOME_ONBOARD',
  WELCOME_AND_VERIFY_EMAIL: 'WELCOME_AND_VERIFY_EMAIL',
  RESET_PASSWORD: 'RESET_PASSWORD',
  WITHDRAW_REQUEST_REJECTED: 'WITHDRAW_REQUEST_REJECTED',
  WITHDRAW_REQUEST_INITIATED: 'WITHDRAW_REQUEST_INITIATED',
  WITHDRAW_REQUEST_SUCCESS: 'WITHDRAW_REQUEST_SUCCESS',
  WITHDRAW_REQUEST_FAILED: 'WITHDRAW_REQUEST_FAILED',
  KYC_VERIFIED_SUCCESS: 'KYC_VERIFIED_SUCCESS',
  KYC_VERIFIED_INITIATED: 'KYC_VERIFIED_INITIATED',
  ADMIN_CREATED: 'ADMIN_CREATED'
}

export const JOINING_BONUS_STATUS = {
  TRUE: true,
  FALSE: false
}

export const WAGERING_STATUS = {
  APPROVED: 'APPROVED',
  PENDING: 'PENDING',
  REJECTED: 'REJECTED',
  REQUESTED: 'REQUESTED',
  RE_REQUESTED: 'RE-REQUESTED',
  ACTIVE: 'ACTIVE',
  COMPLETE: 'COMPLETE'
}

export const BONUS_TYPES = {
  REGISTRATION: 'registration',
  DEPOSIT: 'deposit',
  FREESPINS: 'freespins',
  REFERRAL: 'referral',
  OTHER: 'other',
  CASHBACK: 'cashback',
  FESTIVE: 'festive'
}

export const SETTLEMENT_STATUS = {
  COMPLETED: 'completed',
  PENDING: 'pending'
}

// Wallet Source Types for multi-source bonus tracking
export const SOURCE_TYPES = {
  DEPOSIT: 'deposit',
  WELCOME: 'welcome',
  CASHBACK: 'cashback',
  FESTIVE: 'festive',
  REFERRAL: 'referral',
  HOST_COMPENSATION: 'host_compensation'
}

export const STREAM_COMMISSIONS = {
  TOTAL_PLAY: 0.015,
  TIP_COMMISSION: 0.20
}

export const STREAMER_REFERRAL_COMMISSIONS = {
  LEVEL_1: 5,
  LEVEL_2: 3,
  LEVEL_3: 1
}

export const REFERRAL_COMMISSION_STATUS = {
  PENDING: 'pending',
  CREDITED: 'credited',
  REVOKED: 'revoked'
}

export const REFERRAL_COMMISSION_TYPE = {
  DEPOSIT: 'deposit',
  STREAMER_DEPOSIT: 'streamer_deposit'
}

// Turnaround multipliers for different source types
export const TURNAROUND_MULTIPLIERS = {
  DEPOSIT: 1,
  WELCOME: 1,
  FESTIVE: 3,
  CASHBACK: 5,
  REFERRAL: 3,
  OTHER: 1
}

// Wallet Source Status
export const WALLET_SOURCE_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  REDEEMED: 'redeemed',
  EXPIRED: 'expired'
}

// Redemption Status
export const REDEMPTION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPLETED: 'completed'
}

// Minimum redemption amount in SC
export const MINIMUM_REDEMPTION_AMOUNT = 100

export const providerType = [
  {
    id: 1,
    name: 'slots',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  },
  {
    id: 2,
    name: 'roulette',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  },
  {
    id: 3,
    name: 'blackjack',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  },
  {
    id: 4,
    name: 'baccarat',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  },
  {
    id: 5,
    name: 'game-shows',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  }
]
