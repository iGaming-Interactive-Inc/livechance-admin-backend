import config from '../configs/app.config'
import CryptoJS from 'crypto-js'

const apiSecret = config.get('cryptopay.cryptopay_api_secret_key')

export const createSignature = (requestData, httpMethod, apiPath, date) => {
  const payloadMD5 = CryptoJS.MD5(requestData).toString()
  // const stringToSign = `${httpMethod}\n${payloadMD5}\n${contentType}\n${date}\n${apiPath}`
  const stringToSign = httpMethod + '\n' + payloadMD5 + '\n' + 'application/json' + '\n' + date + '\n' + apiPath
  const hmac = CryptoJS.HmacSHA1(stringToSign, apiSecret)
  const signature = hmac.toString(CryptoJS.enc.Base64)
  return signature
}
