import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'
import { SuccessMessage } from 'helpers/index'

export const getAllPlayersService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/users/list', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getPlayerDetailService = (userId) => {
  return axiosInstance(METHOD_TYPES.get, '/users/details', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { userId }
  })
}

export const createPlayerService = (userData) => {
  return axiosInstance(METHOD_TYPES.post, '/users/create', userData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Player created successfully'
  })
}

export const updatePlayerService = (userData) => {
  return axiosInstance(METHOD_TYPES.put, '/users/update', userData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Player updated successfully'
  })
}

export const updatePlayerStatusService = (userData) => {
  return axiosInstance(METHOD_TYPES.put, '/users/update-status', userData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Player status updated successfully'
  })
}

export const removePlayerMFAService = (userId) => {
  return axiosInstance(METHOD_TYPES.post, '/users/deactivate-2fa', { userId }, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Player MFA removed successfully'
  })
}

export const getLoginLogs = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/users/login-log', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getOnlinePlayers = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/users/online-users', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const addPlayerCommentDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/users/add-comments', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: SuccessMessage.playerCommentsAddedSuccessfully
  })
}

export const updatePlayerCommentStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/users/update-comment', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: SuccessMessage.playerCommentsStatusUpdatedSuccessfully
  })
}

export const updateWithdrawStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/users/update-withdraw-block', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Withdraw request update successfully'
  })
}

export const updateWhitelistStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/users/update-whitelist', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Whitelist status updated successfully'
  })
}

export const getPlayerCommentDetailService = (userId) => {
  return axiosInstance(METHOD_TYPES.get, '/users/comments', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { userId }
  })
}

export const addPlayerGroupDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/users/add-user-group', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: SuccessMessage.playerGroupAddedSuccessfully
  })
}

export const creditBalanceDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/balance-adjustment/credit-balance-adjustment', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Balance add successfully'
  })
}

export const debitBalanceDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/balance-adjustment/debit-balance-adjustment', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Balance add successfully'
  })
}

export const sendBonusAmountToPlayersService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/users/create-user-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Bonus send successfully'
  })
}

export const sendAnnouncementToPlayersService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/users/create-user-announcement', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Announcement send successfully'
  })
}

export const sendEmailToPlayersService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/users/send-custom-email', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Email sent successfully'
  })
}

export const getEmailsDetailService = (userId) => {
  return axiosInstance(METHOD_TYPES.get, '/users/get-user-email', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { userId }
  })
}
