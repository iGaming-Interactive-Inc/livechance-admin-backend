import crypto from 'crypto'
import axios from 'axios'
import Logger from '../libs/logger'

class ZEGOModerationHelper {
  constructor () {
    this.apiUrl = process.env.ZEGO_API_URL || 'https://zegocloud.com/api/v1'
    this.appId = process.env.ZEGO_APP_ID
    this.serverSecret = process.env.ZEGO_SECRET_KEY
    this.callbackSecret = process.env.ZEGO_CALLBACK_SECRET
    this.signatureAlgorithm = process.env.ZEGO_CALLBACK_SIGNATURE_ALGORITHM || 'HMAC-SHA256'
  }

  /**
   * Generate signature for API calls to ZEGOCLOUD
   * @param {string} body - Request body as string
   * @returns {string} HMAC-SHA256 signature
   */
  generateSignature (body) {
    try {
      const signature = crypto
        .createHmac('sha256', this.serverSecret)
        .update(body)
        .digest('hex')

      Logger.debug('📝 Generated ZEGOCLOUD signature', { signatureLength: signature.length })
      return signature
    } catch (error) {
      Logger.error('❌ Failed to generate ZEGOCLOUD signature', { error: error.message })
      throw error
    }
  }

  /**
   * Verify webhook signature from ZEGOCLOUD
   * @param {string} payload - Request body as string
   * @param {string} receivedSignature - Signature from X-Zego-Signature header
   * @returns {boolean} Whether signature is valid
   */
  verifyWebhookSignature (payload, receivedSignature) {
    try {
      const calculatedSignature = crypto
        .createHmac('sha256', this.callbackSecret)
        .update(payload)
        .digest('hex')

      const isValid = calculatedSignature === receivedSignature

      if (!isValid) {
        Logger.warn('⚠️ Invalid ZEGOCLOUD webhook signature', {
          received: receivedSignature.slice(0, 16) + '...',
          calculated: calculatedSignature.slice(0, 16) + '...'
        })
      }

      return isValid
    } catch (error) {
      Logger.error('❌ Failed to verify ZEGOCLOUD signature', { error: error.message })
      return false
    }
  }

  /**
   * Call ZEGOCLOUD API to start content moderation
   * @param {string} roomId - ZEGO room ID
   * @param {string} eventId - Event identifier
   * @param {object} callbackUrls - Webhook URLs for results and status
   * @returns {object} Response with taskId
   */
  async startCensorVideoV2 (roomId, eventId, callbackUrls) {
    try {
      const payload = {
        room_id: roomId,
        push_url: callbackUrls.result, // ZEGOCLOUD sends results here
        push_url_status: callbackUrls.status, // ZEGOCLOUD sends status here
        business_type: 5 // 5 = Video/voice stream monitoring
      }

      const body = JSON.stringify(payload)
      const signature = this.generateSignature(body)

      Logger.info('🚀 Calling ZEGOCLOUD StartCensorVideoV2', {
        roomId,
        eventId,
        url: `${this.apiUrl}/startCensorVideoV2`
      })

      const response = await axios.post(`${this.apiUrl}/startCensorVideoV2`, payload, {
        headers: {
          'X-Zego-App-Id': this.appId,
          'X-Zego-Signature': signature,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      })

      if (response.status === 200 && response.data && response.data.code === 0) {
        const taskId = response.data.data?.task_id

        Logger.info('✅ ZEGOCLOUD started successfully', { taskId, roomId })

        return {
          success: true,
          taskId,
          status: 'running',
          timestamp: new Date().toISOString()
        }
      }

      throw new Error(`ZEGOCLOUD error: ${response.data?.msg || 'Unknown error'}`)
    } catch (error) {
      Logger.error('❌ ZEGOCLOUD StartCensorVideoV2 failed', {
        error: error.message,
        roomId,
        eventId
      })

      const err = new Error('Failed to start ZEGOCLOUD moderation')
      err.code = 'ZEGO_START_ERROR'
      err.details = error.message
      throw err
    }
  }

  /**
   * Call ZEGOCLOUD API to stop content moderation
   * @param {string} taskId - Task ID returned from start
   * @returns {object} Response confirming stop
   */
  async stopCensorVideoV2 (taskId) {
    try {
      const payload = {
        task_id: taskId
      }

      const body = JSON.stringify(payload)
      const signature = this.generateSignature(body)

      Logger.info('🛑 Calling ZEGOCLOUD StopCensorVideoV2', { taskId })

      const response = await axios.post(`${this.apiUrl}/stopCensorVideoV2`, payload, {
        headers: {
          'X-Zego-App-Id': this.appId,
          'X-Zego-Signature': signature,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      })

      if (response.status === 200 && response.data && response.data.code === 0) {
        Logger.info('✅ ZEGOCLOUD stopped successfully', { taskId })

        return {
          success: true,
          taskId,
          status: 'stopped',
          timestamp: new Date().toISOString()
        }
      }

      throw new Error(`ZEGOCLOUD error: ${response.data?.msg || 'Unknown error'}`)
    } catch (error) {
      Logger.error('❌ ZEGOCLOUD StopCensorVideoV2 failed', {
        error: error.message,
        taskId
      })

      const err = new Error('Failed to stop ZEGOCLOUD moderation')
      err.code = 'ZEGO_STOP_ERROR'
      err.details = error.message
      throw err
    }
  }

  /**
   * Parse webhook payload to extract moderation results
   * @param {object} payload - Webhook payload from ZEGOCLOUD
   * @returns {object} Parsed result
   */
  parseResultPayload (payload) {
    try {
      return {
        taskId: payload.task_id,
        riskLevel: payload.hit_flag ? 'REJECT' : 'PASS', // hit_flag = content violation detected
        resultType: payload.audio_url ? 'AUDIO' : payload.image_url ? 'VIDEO' : 'TEXT',
        flaggedText: payload.hit_word_list?.join(', ') || payload.reason || 'Flagged content',
        audioUrl: payload.audio_url,
        frameUrl: payload.image_url,
        businessLabels: payload.business_type || {},
        fullDetails: payload
      }
    } catch (error) {
      Logger.error('❌ Failed to parse ZEGOCLOUD result payload', { error: error.message })
      throw error
    }
  }

  /**
   * Parse status webhook payload
   * @param {object} payload - Status webhook from ZEGOCLOUD
   * @returns {object} Parsed status
   */
  parseStatusPayload (payload) {
    try {
      const statusMap = {
        1: 'running',
        2: 'stopped',
        3: 'failed',
        4: 'completed'
      }

      return {
        taskId: payload.task_id,
        status: statusMap[payload.status] || 'unknown',
        message: payload.message || '',
        errorCode: payload.error_code,
        fullDetails: payload
      }
    } catch (error) {
      Logger.error('❌ Failed to parse ZEGOCLOUD status payload', { error: error.message })
      throw error
    }
  }
}

export default new ZEGOModerationHelper()
