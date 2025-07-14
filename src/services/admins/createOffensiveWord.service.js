import ServiceBase from '../../libs/serviceBase'
import ajv from '../../libs/ajv'

const schema = {
  type: 'object',
  properties: {
    word: { type: 'string' }
  },
  required: ['word']
}
const constraints = ajv.compile(schema)

export default class CreateOffensiveWordService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: {
        OffensiveWord: OffensiveWordModel
      },
      sequelizeTransaction
    } = this.context

    const { word } = this.args

    const checkWord = await OffensiveWordModel.findOne({
      where: {
        word
      }
    })

    if (checkWord) this.addError('OffensiveWordAlreadyExistErrorType')

    await OffensiveWordModel.create({ word },
      { transaction: sequelizeTransaction })
    return { message: 'Offensive word Created successfully', word }
  }
}
