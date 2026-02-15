import bcrypt from 'bcrypt'
import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'
import config from '../../configs/app.config'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    email: { type: 'string' },
    userName: {
      type: 'string',
      // pattern: '^[a-zA-Z0-9]*$',
      minLength: 5,
      maxLength: 50
    },
    emailVerified: {
      type: 'boolean'
    },
    firstName: {
      type: 'string'
    },
    lastName: {
      type: 'string'
    },
    dateOfBirth: {
      type: 'string'
    },
    signInIp: {
      type: 'string'
    },
    gender: {
      type: 'string',
      enum: ['male', 'female', 'other']
    },
    locale: {
      type: 'string',
      pattern: '^[a-zA-Z]*$',
      minLength: 2,
      maxLength: 30
    },
    phone: {
      type: ['string', 'number']
    },
    country: {
      type: ['string', 'number']
    },
    sumsubKycStatus: {
      type: ['object', 'null']
    }
  }
}

const constraints = ajv.compile(schema)

export default class UpdateUserService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { User: UserModel },
      sequelizeTransaction
    } = this.context

    this.args.userName = this.args?.userName?.toLowerCase?.()
    this.args.email = this.args?.email?.toLowerCase?.()
    const country = this.args?.country
    const emailVerified = this.args?.emailVerified
    const sumsubKycStatus = this.args?.sumsubKycStatus
    if (this.args.password) {
      this.args.encryptedPassword = await bcrypt.hash(
        this.args.password,
        config.get('bcrypt.hashing_rounds')
      )
    }
    const updateFields = { emailVerified, country }
    if (sumsubKycStatus !== undefined) {
      updateFields.sumsubKycStatus = sumsubKycStatus
    }
    const user = await UserModel.update(
      updateFields,
      {
        where: { id: this.args.id },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )

    const {
      firstName,
      lastName,
      userName,
      signInIp,
      gender,
      locale,
      dateOfBirth,
      phone
    } = user

    if (!user) {
      return this.addError(
        'UserNotExistsErrorType',
        `userId: ${this.args.userId}`
      )
    }
    return {
      firstName,
      lastName,
      dateOfBirth,
      userName,
      signInIp,
      gender,
      locale,
      phone,
      country,
      message: 'User Profile updated'
    }
  }
}
