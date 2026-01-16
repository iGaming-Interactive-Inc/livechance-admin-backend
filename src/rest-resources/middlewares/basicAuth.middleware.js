'use strict'

import { StatusCodes } from 'http-status-codes'

/**
 * Basic Authentication Middleware for internal service calls
 * Validates Basic Auth credentials from .env (BASIC_AUTH_USERNAME, BASIC_AUTH_PASSWORD)
 */
export default function basicAuthMiddleware () {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization

      if (!authHeader || !authHeader.startsWith('Basic ')) {
        return res.status(StatusCodes.UNAUTHORIZED).json({
          success: false,
          message: 'Missing or invalid Authorization header'
        })
      }

      // Decode Basic Auth credentials
      const base64Credentials = authHeader.split(' ')[1]
      const credentials = Buffer.from(base64Credentials, 'base64').toString('utf-8')
      const [username, password] = credentials.split(':')

      // Get credentials from environment
      const validUsername = process.env.BASIC_AUTH_USERNAME || 'username'
      const validPassword = process.env.BASIC_AUTH_PASSWORD || 'password'

      // Validate credentials
      if (username !== validUsername || password !== validPassword) {
        console.warn('Basic Auth failed:', { username, ip: req.ip })
        return res.status(StatusCodes.UNAUTHORIZED).json({
          success: false,
          message: 'Invalid credentials'
        })
      }

      // Auth successful
      if (req.context) {
        req.context.basicAuth = { username }
      }
      next()
    } catch (error) {
      console.error('Error in basicAuthMiddleware:', error.message)
      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: 'Authentication error'
      })
    }
  }
}
