import ServiceBase from '../../libs/serviceBase'
import axios from 'axios'
import { st8GenerateSign } from '../../utils/st8ECDSASignature.utils'
import config from '../../configs/app.config'
import CreateCasinoProviderService from './createCasinoProvider.service'
import CreateCasinoCategoryService from './createCasinoCategory.service'
import CreateCasinoGameService from './createCasinoGame.service'

export default class St8GetGameService extends ServiceBase {
  async run () {
    console.log('---------======================== St8GetGameService ---- START =======================---------')
    const responseObject = {}

    const data = ''
    const encodedData = st8GenerateSign(data)

    const getGamesResponse = await axios.get(
      `${config.get('st8casino.baseHost')}/api/operator/v1/games`,
      {
        headers: {
          'Content-Type': 'application/json',
          'x-st8-sign': encodedData
        }
      }
    )

    responseObject.data = getGamesResponse.data

    const developers = responseObject.data.developers
    developers.forEach(developer => {
      const dev = (CreateCasinoProviderService.execute({ developer: developer }, this.context)).result
      console.log(dev)
    })

    const categories = responseObject.data.categories
    categories.forEach(category => {
      const cat = (CreateCasinoCategoryService.execute({ category: category }, this.context)).result
      console.log(cat)
    })

    const games = responseObject.data.games
    games.forEach(game => {
      const gam = (CreateCasinoGameService.execute({ game: game }, this.context)).result
      console.log(gam)
    })

    console.log('---------======================= St8GetGameService ---- END =======================---------')
    return responseObject
  }
}
