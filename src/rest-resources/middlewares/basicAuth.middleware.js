'use strict'

import { StatusCodes } from 'http-status-codes'
import config from '../../configs/app.config'

/**
 * Basic Authentication Middleware for internal service calls
 * Validates Basic Auth credentials from .env (BASIC_AUTH_USERNAME, BASIC_AUTH_PASSWORD)
 */
export default function basicAuthMiddleware () {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization
      console.log('Authorization Header:', authHeader)
      console.log('Authorization Header Type:', typeof authHeader)
      console.log('Authorization Header Length:', authHeader?.length)

      if (!authHeader || !authHeader.startsWith('Basic ')) {
        return res.status(StatusCodes.UNAUTHORIZED).json({
          success: false,
          message: 'Missing or invalid Authorization header'
        })
      }

      // Decode Basic Auth credentials - split by space
      const parts = authHeader.split(' ')
      console.log('Split Parts:', parts)
      console.log('Split Parts Length:', parts.length)
      const base64Credentials = parts[1]

      if (!base64Credentials) {
        console.error('Base64 credentials missing from Authorization header')
        console.error('Auth Header parts:', authHeader.split(' '))
        return res.status(StatusCodes.UNAUTHORIZED).json({
          success: false,
          message: 'Invalid Authorization header format'
        })
      }

      console.log('Base64 Credentials:', base64Credentials)
      const credentials = Buffer.from(base64Credentials, 'base64').toString('utf-8')
      const [username, password] = credentials.split(':')
      console.log('Decoded Credentials:', { username, password })

      // Get credentials from config
      const validUsername = config.get('basic_auth.username')
      const validPassword = config.get('basic_auth.password')
      console.log('Expected Credentials:', { validUsername, validPassword })

      // Validate credentials
      if (username !== validUsername || password !== validPassword) {
        console.warn('Basic Auth failed:', { username, ip: req.ip })
        console.warn('Validation details:', {
          usernameMatch: username === validUsername,
          passwordMatch: password === validPassword,
          providedUsername: username,
          expectedUsername: validUsername,
          providedPassword: password,
          expectedPassword: validPassword
        })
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
