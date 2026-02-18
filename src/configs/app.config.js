import convict from 'convict'
import dotenv from 'dotenv'
import fs from 'fs'

if (fs.existsSync('.env')) {
  const envConfig = dotenv.parse(fs.readFileSync('.env'))

  for (const key in envConfig) {
    process.env[key] = envConfig[key]
  }
}

// Ensure AWS SDK has a region to avoid reading ~/.aws/config when AWS_SDK_LOAD_CONFIG=1
if (!process.env.AWS_REGION) {
  // Prefer explicit S3 region env if provided
  const fallbackRegion = process.env.AWS_S3_REGION
  process.env.AWS_REGION = fallbackRegion
}

const config = convict({
  app: {
    name: {
      doc: 'Name of the service',
      format: String,
      default: 'live-chance-admin-backend'
    },
    app_name: {
      doc: 'Name of the application',
      format: String,
      default: 'Live Chance',
      env: 'APP_NAME'
    }
  },

  user_frontend_app_url: {
    format: String,
    default: '',
    env: 'APP_USER_FRONTEND_URL'
  },

  user_backend_app_url: {
    format: String,
    default: '',
    env: 'APP_USER_BACKEND_URL'
  },

  admin_frontend_app_url: {
    format: String,
    default: '',
    env: 'APP_ADMIN_FRONTEND_URL'
  },
  game_engine_url: {
    format: String,
    default: 'http://game-engine-and-queue-workers-dashboard:8080',
    env: 'GAME_ENGINE_URL'
  },

  internal_service_key: {
    doc: 'Shared key for internal service-to-service auth',
    format: String,
    default: '',
    env: 'INTERNAL_SERVICE_KEY'
  },

  env: {
    doc: 'The application environment.',
    format: ['production', 'development', 'staging', 'test'],
    default: 'development',
    env: 'NODE_ENV'
  },

  port: {
    doc: 'The port to bind.',
    format: 'port',
    default: 8080,
    env: 'PORT'
  },

  db: {
    name: {
      doc: 'Database Name',
      format: String,
      default: 'api',
      env: 'DB_NAME'
    },
    username: {
      doc: 'Database user',
      format: String,
      default: 'postgres',
      env: 'DB_USERNAME'
    },
    password: {
      doc: 'Database password',
      format: '*',
      default: 'postgres',
      env: 'DB_PASSWORD'
    },
    host: {
      doc: 'DB host',
      format: String,
      default: '127.0.0.1',
      env: 'DB_HOST'
    },
    port: {
      doc: 'DB PORT',
      format: 'port',
      default: '5432',
      env: 'DB_PORT'
    }
  },

  slave_db: {
    name: {
      doc: 'Database Name',
      format: String,
      default: 'api',
      env: 'SLAVE_DB_NAME'
    },
    username: {
      doc: 'Database user',
      format: String,
      default: 'postgres',
      env: 'SLAVE_DB_USERNAME'
    },
    password: {
      doc: 'Database password',
      format: '*',
      default: 'postgres',
      env: 'SLAVE_DB_PASSWORD'
    },
    host: {
      doc: 'DB host',
      format: String,
      default: '127.0.0.1',
      env: 'SLAVE_DB_HOST'
    },
    port: {
      doc: 'DB PORT',
      format: 'port',
      default: '5432',
      env: 'SLAVE_DB_PORT'
    }
  },

  redis_db: {
    password: {
      doc: 'Redis Database password',
      format: '*',
      default: '',
      env: 'REDIS_DB_PASSWORD'
    },
    host: {
      doc: 'Redis DB host',
      format: String,
      default: '127.0.0.1',
      env: 'REDIS_DB_HOST'
    },
    port: {
      doc: 'Redis DB PORT',
      format: 'port',
      default: 6379,
      env: 'REDIS_DB_PORT'
    }
  },

  log_level: {
    doc: 'level of logs to show',
    format: String,
    default: 'debug',
    env: 'LOG_LEVEL'
  },

  jwt: {
    login_token_secret: {
      doc: 'JWT Secret Key',
      format: String,
      default: 'secretkey',
      env: 'JWT_LOGIN_SECRET'
    },
    login_token_expiry: {
      doc: 'JWT Expiry time',
      format: String,
      default: '1d',
      env: 'JWT_LOGIN_TOKEN_EXPIRY'
    }
  },

  bcrypt: {
    hashing_rounds: {
      doc: 'Bcrypt Hashing rounds',
      default: 15,
      format: Number,
      env: 'HASHING_ROUNDS'
    }
  },

  web_app: {
    whitelist: {
      default: [],
      format: Array,
      env: 'WHITELIST'
    }
  },

  aws: {
    s3: {
      region: {
        doc: 'S3 region name',
        format: String,
        default: '',
        env: 'AWS_S3_REGION'
      },
      bucket_name: {
        doc: 'bucket name',
        format: String,
        default: '',
        env: 'AWS_S3_BUCKET_NAME'
      },
      stream_bucket_name: {
        doc: 'stream_bucket name',
        format: String,
        default: '',
        env: 'AWS_S3_BUCKET_NAME_STREAM'
      },
      access_key_id: {
        doc: 'access key id',
        format: String,
        default: '',
        env: 'AWS_S3_ACCESS_KEY_ID'
      },
      secret_access_key: {
        doc: 'secret access key',
        format: String,
        default: '',
        env: 'AWS_S3_SECRET_ACCESS_KEY'
      },
      static_asset_url: {
        doc: 'The s3 URL to fetch images and other static assets',
        format: String,
        default: 'http://localhost:8080',
        env: 'AWS_S3_STATIC_ASSET_URL'
      },
      cloud_front_url: {
        doc: 'Cloud front URL',
        format: String,
        default: '',
        env: 'CLOUD_FRONT_URL'
      }
    }
  },

  coin_payments: {
    public_key: {
      doc: 'Coin Payments public key',
      format: String,
      default: '',
      env: 'COIN_PAYMENTS_PUBLIC_KEY'
    },
    secret: {
      doc: 'coin payments secret key',
      format: String,
      default: '',
      env: 'COIN_PAYMENTS_SECRET'
    },
    ipn_secret: {
      doc: 'coin payments ipn secret key',
      format: String,
      default: '',
      env: 'COIN_PAYMENTS_IPN_SECRET'
    },
    merchant_id: {
      doc: 'coin payments merchant id',
      format: String,
      default: '',
      env: 'COIN_PAYMENTS_MERCHANT_ID'
    }
  },

  short_url: {
    api_key: {
      default: '',
      env: 'SHORT_URL_API_KEY'
    }
  },

  st8casino: {
    baseHost: {
      format: String,
      default: '',
      env: 'ST8_BASE_HOST'
    },
    st8OperatorCode: {
      format: String,
      default: '',
      env: 'ST8_OPERATOR_CODE'
    },
    st8Site: {
      format: String,
      default: '',
      env: 'ST8_SITE'
    }
  },

  vegasSoftware: {
    baseHost: {
      doc: 'Vegas Software API base URL',
      format: String,
      default: '',
      env: 'VEGAS_SOFTWARE_BASE_HOST'
    },
    apiKey: {
      doc: 'Vegas Software API key',
      format: String,
      default: '',
      env: 'VEGAS_SOFTWARE_API_KEY'
    },
    secretKey: {
      doc: 'Vegas Software secret key for hash validation',
      format: String,
      default: '',
      env: 'VEGAS_SOFTWARE_SECRET_KEY'
    },
    siteId: {
      doc: 'Vegas Software site ID',
      format: String,
      default: '',
      env: 'VEGAS_SOFTWARE_SITE_ID'
    },
    gameLaunchBaseUrl: {
      doc: 'Vegas Software game launch base URL',
      format: String,
      default: '',
      env: 'VEGAS_SOFTWARE_GAME_LAUNCH_BASE_URL'
    }
  },

  tequityOriginals: {
    baseHost: {
      doc: 'Tequity Originals API base URL',
      format: String,
      default: '',
      env: 'TEQUITY_ORIGINALS_BASE_HOST'
    },
    secretKey: {
      doc: 'Tequity Originals HMAC secret key for request validation',
      format: String,
      default: '',
      env: 'TEQUITY_ORIGINALS_SECRET_KEY'
    },
    operatorId: {
      doc: 'Tequity Originals operator ID',
      format: String,
      default: '',
      env: 'TEQUITY_ORIGINALS_OPERATOR_ID'
    },
    walletId: {
      doc: 'Tequity Originals wallet ID',
      format: String,
      default: '',
      env: 'TEQUITY_ORIGINALS_WALLET_ID'
    },
    gameLaunchBaseUrl: {
      doc: 'Tequity Originals game launch base URL',
      format: String,
      default: '',
      env: 'TEQUITY_ORIGINALS_GAME_LAUNCH_BASE_URL'
    },
    minBet: {
      doc: 'Minimum bet amount in EUR',
      format: Number,
      default: 1,
      env: 'TEQUITY_ORIGINALS_MIN_BET'
    },
    maxBet: {
      doc: 'Maximum bet amount in EUR',
      format: Number,
      default: 20,
      env: 'TEQUITY_ORIGINALS_MAX_BET'
    },
    maxExposure: {
      doc: 'Maximum exposure amount in EUR',
      format: Number,
      default: 10000,
      env: 'TEQUITY_ORIGINALS_MAX_EXPOSURE'
    }
  },

  cryptopay: {
    cryptopay_api_secret_key: {
      format: String,
      default: '',
      env: 'CRYPTOPAY_API_SECRET_KEY'
    },
    cryptopay_api_key: {
      format: String,
      default: '',
      env: 'CRYPTOPAY_API_KEY'
    }
  },

  betterstack: {
    betterstack_api_url: {
      format: String,
      default: '',
      env: 'BETTERLIVE_API_URL'
    },
    betterstack_api_key: {
      format: String,
      default: '',
      env: 'BETTERLIVE_API_KEY'
    }
  },

  game_engine_request_validation_security_key: {
    format: String,
    default: 'game_engine_request_validation_security_key',
    env: 'GAME_ENGINE_REQUEST_VALIDATION_SECURITY_KEY'
  },

  basic_auth: {
    username: {
      doc: 'Basic Auth User Name',
      format: String,
      default: 'username',
      env: 'BASIC_AUTH_USERNAME'
    },
    password: {
      doc: 'Basic Auth User Password',
      format: String,
      default: 'password',
      env: 'BASIC_AUTH_PASSWORD'
    }
  },
  // This is for Ibankroll this is for Kafka communication
  iBankroll: {
    enabled: {
      doc: 'Enable iBankroll Kafka integration',
      format: Boolean,
      default: false,
      env: 'KAFKA_ENABLED'
    },
    brokers: {
      doc: 'Kafka broker URLs (comma-separated)',
      format: String,
      default: '',
      env: 'KAFKA_BROKERS'
    },
    clientName: {
      doc: 'Kafka client name',
      format: String,
      default: 'client-livechance',
      env: 'KAFKA_CLIENT_NAME'
    },
    username: {
      doc: 'Kafka SASL username',
      format: String,
      default: '',
      env: 'KAFKA_USERNAME'
    },
    password: {
      doc: 'Kafka SASL password',
      format: String,
      default: '',
      env: 'KAFKA_PASSWORD'
    },
    kafka: {
      topic: {
        doc: 'Kafka topic for iBankroll messages',
        format: String,
        default: 'client-livechance-bets',
        env: 'KAFKA_TOPIC'
      }
    },
    environment: {
      doc: 'iBankroll environment (sandbox/production)',
      format: ['sandbox', 'production'],
      default: 'sandbox',
      env: 'KAFKA_ENVIRONMENT'
    }
  }

})

config.validate({ allowed: 'strict' })

export default config
