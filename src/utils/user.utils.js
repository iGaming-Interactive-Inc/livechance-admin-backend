export const getUserTokenCacheKey = (userId) => {
  return `UserToken-${userId}`
}

export const getOnlineUser = (loggedInUserKeys) => {
  const userIds = []
  loggedInUserKeys.forEach(key => {
    const onlineUserId = key.split('-')
    userIds.push(onlineUserId[1])
  })

  return userIds
}
