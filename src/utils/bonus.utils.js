const moment = require('moment')

export const getBonusExpiryDate = (hours) => {
  const currentDate = moment()
  const futureDate = currentDate.add(hours, 'h')
  return futureDate.format('YYYY-MM-DD HH:mm:ss')
}
