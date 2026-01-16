import Logger from '../../libs/logger'

class ModerationEmitter {
  constructor () {
    this.io = null
  }

  /**
   * Initialize Socket.io instance
   * @param {object} socketIO - Socket.io instance
   */
  setIO (socketIO) {
    this.io = socketIO
    Logger.info('✅ Moderation emitter initialized with Socket.io')
  }

  /**
   * Emit task started event
   * Event: /moderation/task:started
   */
  notifyTaskStarted (taskId, data) {
    try {
      if (!this.io) {
        Logger.warn('⚠️ Socket.io not initialized for task:started')
        return
      }

      const payload = {
        taskId,
        status: 'running',
        startedAt: new Date().toISOString(),
        ...data
      }

      this.io.to('/admin').emit('/moderation/task:started', payload)

      Logger.debug('📡 Emitted task:started event', { taskId })
    } catch (error) {
      Logger.error('❌ Failed to emit task:started', { error: error.message })
    }
  }

  /**
   * Emit task stopped event
   * Event: /moderation/task:stopped
   */
  notifyTaskStopped (taskId, data) {
    try {
      if (!this.io) {
        Logger.warn('⚠️ Socket.io not initialized for task:stopped')
        return
      }

      const payload = {
        taskId,
        status: 'stopped',
        stoppedAt: new Date().toISOString(),
        ...data
      }

      this.io.to('/admin').emit('/moderation/task:stopped', payload)

      Logger.debug('📡 Emitted task:stopped event', { taskId })
    } catch (error) {
      Logger.error('❌ Failed to emit task:stopped', { error: error.message })
    }
  }

  /**
   * Emit result received event
   * Event: /moderation/result:received
   */
  notifyResultReceived (resultId, data) {
    try {
      if (!this.io) {
        Logger.warn('⚠️ Socket.io not initialized for result:received')
        return
      }

      const payload = {
        resultId,
        receivedAt: new Date().toISOString(),
        ...data
      }

      this.io.to('/admin').emit('/moderation/result:received', payload)

      Logger.debug('📡 Emitted result:received event', { resultId })
    } catch (error) {
      Logger.error('❌ Failed to emit result:received', { error: error.message })
    }
  }

  /**
   * Emit result escalated event (requires review)
   * Event: /moderation/result:escalated
   */
  notifyResultEscalated (resultId, data) {
    try {
      if (!this.io) {
        Logger.warn('⚠️ Socket.io not initialized for result:escalated')
        return
      }

      const payload = {
        resultId,
        requiresAction: true,
        escalatedAt: new Date().toISOString(),
        ...data
      }

      this.io.to('/admin').emit('/moderation/result:escalated', payload)

      Logger.debug('📡 Emitted result:escalated event', { resultId })
    } catch (error) {
      Logger.error('❌ Failed to emit result:escalated', { error: error.message })
    }
  }

  /**
   * Emit content blocked event (auto-action taken)
   * Event: /moderation/content:blocked
   */
  notifyContentBlocked (resultId, data) {
    try {
      if (!this.io) {
        Logger.warn('⚠️ Socket.io not initialized for content:blocked')
        return
      }

      const payload = {
        resultId,
        action: 'blocked',
        blockedAt: new Date().toISOString(),
        ...data
      }

      this.io.to('/admin').emit('/moderation/content:blocked', payload)

      Logger.debug('📡 Emitted content:blocked event', { resultId })
    } catch (error) {
      Logger.error('❌ Failed to emit content:blocked', { error: error.message })
    }
  }

  /**
   * Emit action taken event (admin or auto action)
   * Event: /moderation/action:taken
   */
  notifyActionTaken (actionId, data) {
    try {
      if (!this.io) {
        Logger.warn('⚠️ Socket.io not initialized for action:taken')
        return
      }

      const payload = {
        actionId,
        actionTakenAt: new Date().toISOString(),
        ...data
      }

      this.io.to('/admin').emit('/moderation/action:taken', payload)

      Logger.debug('📡 Emitted action:taken event', { actionId })
    } catch (error) {
      Logger.error('❌ Failed to emit action:taken', { error: error.message })
    }
  }

  /**
   * Emit task error event
   * Event: /moderation/task:error
   */
  notifyTaskError (taskId, error, data) {
    try {
      if (!this.io) {
        Logger.warn('⚠️ Socket.io not initialized for task:error')
        return
      }

      const payload = {
        taskId,
        error: error.message || error,
        errorAt: new Date().toISOString(),
        ...data
      }

      this.io.to('/admin').emit('/moderation/task:error', payload)

      Logger.debug('📡 Emitted task:error event', { taskId })
    } catch (error) {
      Logger.error('❌ Failed to emit task:error', { error: error.message })
    }
  }

  /**
   * Emit generic result event
   * Event: /moderation/result:received (with all details)
   */
  notifyResultWithDetails (resultId, data) {
    try {
      if (!this.io) {
        Logger.warn('⚠️ Socket.io not initialized for result details')
        return
      }

      const payload = {
        resultId,
        timestamp: new Date().toISOString(),
        ...data
      }

      this.io.to('/admin').emit('/moderation/result:received', payload)

      Logger.debug('📡 Emitted result:received with details', { resultId })
    } catch (error) {
      Logger.error('❌ Failed to emit result details', { error: error.message })
    }
  }
}

export default new ModerationEmitter()
