import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetUserDetailService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        User: UserModel,
        Wallet: WalletModel,
        Currency: CurrencyModel,
        FavouriteGame: FavouriteGameModel,
        CustomFavouriteGame: CustomFavouriteGameModel,
        CasinoGame: CasinoGameModel,
        Game: GameModel

      },
      sequelizeTransaction
    } = this.context

    // const userDetail = await UserModel.findOne({
    //   where: { id: this.args.userId },
    //   include: [{
    //     model: WalletModel,
    //     as: 'wallets',
    //     include: [{ model: CurrencyModel, as: 'currency' }]
    //   }],
    //   attributes: { exclude: ['encryptedPassword'] },
    //   transaction: sequelizeTransaction
    // })

    const userDetail = await UserModel.findOne({
      where: { id: this.args.userId },
      include: [
        {
          model: WalletModel,
          as: 'wallets',
          include: [{ model: CurrencyModel, as: 'currency' }]
        },
        {
          model: FavouriteGameModel,
          include: [
            {
              model: CasinoGameModel
            }
          ]
        },
        {
          model: CustomFavouriteGameModel,
          include: [
            {
              model: GameModel
            }
          ]
        }
      ],
      attributes: { exclude: ['encryptedPassword'] },
      transaction: sequelizeTransaction
    })

    if (!userDetail) {
      this.addError('UserNotExistsErrorType', `userId ${this.args.userId}`)
      return
    }

    return userDetail.toJSON()
  }
}
