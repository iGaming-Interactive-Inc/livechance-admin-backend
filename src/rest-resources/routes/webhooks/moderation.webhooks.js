import express from 'express'
import bodyParser from 'body-parser'
import ModerationController from '../../controllers/moderation.controller'

const router = express.Router()

// Middleware to capture raw body for signature verification
const rawBodyMiddleware = bodyParser.json({
  verify: (req, res, buf, encoding) => {
    req.rawBody = buf.toString(encoding || 'utf8')
  }
})

/**
 * Webhook: Moderation Result Callback
 * POST /webhooks/moderation/result
 * Public: No authentication required (signature verification in controller)
 * Header: X-Zego-Signature
 */
router.post('/result', rawBodyMiddleware, ModerationController.handleResultCallback)

/**
 * Webhook: Moderation Status Callback
 * POST /webhooks/moderation/status
 * Public: No authentication required (signature verification in controller)
 * Header: X-Zego-Signature
 */
router.post('/status', rawBodyMiddleware, ModerationController.handleStatusCallback)

export default router
