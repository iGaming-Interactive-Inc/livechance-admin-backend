import express from 'express'
import onHealthCheck from '../../libs/onHealthCheck'
import apiRouter from './api'
import moderationWebhooks from './webhooks/moderation.webhooks'

const router = express.Router()

router.use('/api', apiRouter)
router.use('/webhooks/moderation', moderationWebhooks)
router.get('/health-check', async (_, res) => {
  try {
    const response = await onHealthCheck()
    res.json(response)
  } catch (error) {
    res.status(503)
    res.send()
  }
})

export default router
