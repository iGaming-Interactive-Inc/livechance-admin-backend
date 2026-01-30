import axios from 'axios'
import config from '../../configs/app.config'

/**
 * GET /api/v1/rgs/build-info
 * Protected by JWT, proxies to RGS `/build-info` using Basic Auth
 */
export const getBuildInfo = async (req, res) => {
  try {
    const baseUrl = config.get('game_engine_url')
    const username = config.get('basic_auth.username')
    const password = config.get('basic_auth.password')
    const token = Buffer.from(`${username}:${password}`).toString('base64')

    const response = await axios.get(`${baseUrl}/build-info`, {
      headers: {
        Authorization: `Basic ${token}`
      },
      timeout: 5000
    })

    res.json(response.data)
  } catch (err) {
    const status = err?.response?.status || 502
    res.status(status).json({ error: 'failed_to_proxy_build_info' })
  }
}

export default {
  getBuildInfo
}
