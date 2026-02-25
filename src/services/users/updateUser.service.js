import bcrypt from 'bcrypt'
import _ from 'lodash'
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
      minLength: 3,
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
    if (this.args.password) {
      this.args.encryptedPassword = await bcrypt.hash(
        this.args.password,
        config.get('bcrypt.hashing_rounds')
      )
    }
    const updateFields = _({
      email: this.args.email,
      userName: this.args.userName,
      emailVerified: this.args.emailVerified,
      firstName: this.args.firstName,
      lastName: this.args.lastName,
      dateOfBirth: this.args.dateOfBirth,
      signInIp: this.args.signInIp,
      gender: this.args.gender,
      locale: this.args.locale,
      phone: this.args.phone,
      country: this.args.country,
      sumsubKycStatus: this.args.sumsubKycStatus,
      encryptedPassword: this.args.encryptedPassword
    }).omit(_.isUndefined).omit(_.isNull).value()

    const [updatedCount] = await UserModel.update(
      updateFields,
      {
        where: { id: this.args.id },
        individualHooks: true,
        transaction: sequelizeTransaction
      }
    )

    if (!updatedCount) {
      return this.addError(
        'UserNotExistsErrorType',
        `userId: ${this.args.userId}`
      )
    }

    const user = await UserModel.findByPk(this.args.id, {
      transaction: sequelizeTransaction
    })

    const {
      firstName,
      lastName,
      userName,
      signInIp,
      gender,
      locale,
      dateOfBirth,
      phone,
      country
    } = user || {}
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
