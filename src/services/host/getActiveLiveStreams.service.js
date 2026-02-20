'use strict'

import ajv from '../../libs/ajv'
import ServiceBase from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    limit: { type: ['number', 'string'] },
    offset: { type: ['number', 'string'] },
    status: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export default class GetActiveLiveStreamsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      dbModels: { LiveStreamMetadata: LiveStreamMetadataModel },
      sequelizeTransaction
    } = this.context

    const { limit = 10, offset = 0, status = 'active' } = this.args

    let isLiveStreamActive
    if (status === 'active') isLiveStreamActive = true
    if (status === 'inactive') isLiveStreamActive = false

    const { count, rows } = await LiveStreamMetadataModel.findAndCountAll({
      where: {
        ...(typeof isLiveStreamActive === 'boolean' ? { isLiveStreamActive } : {})
      },
      attributes: ['userId', 'meetingId', 'createdAt', 'isLiveStreamActive', 'moreDetails'],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit, 10),
      offset: parseInt(offset, 10),
      transaction: sequelizeTransaction
    })

    return {
      count,
      rows: rows.map((row) => ({
        ...row.toJSON(),
        status: row.isLiveStreamActive
      }))
    }
  }
}
