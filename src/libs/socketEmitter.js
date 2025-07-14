import { Emitter as SocketEmitter } from '@socket.io/redis-emitter'
import redisClient from './redisClient'

const socketEmitter = new SocketEmitter(redisClient.publisherClient)

export default socketEmitter
