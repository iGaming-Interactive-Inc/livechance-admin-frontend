import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'

export const getAllHostsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/list', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getHostDetailService = (hostId) => {
  return axiosInstance(METHOD_TYPES.get, '/host/details', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { hostId }
  })
}

export const createHostService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/host/create', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Host created successfully'
  })
}

export const updateHostService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/host/edit-profile', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Host updated successfully'
  })
}

export const updateHostStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/host/edit-profile', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Host status updated successfully'
  })
}

// export const removePlayerMFAService = (userId) => {
//   return axiosInstance(METHOD_TYPES.post, '/users/deactivate-2fa', { userId }, {
//     server: microServices.USER_URL,
//     loader: LOADER_HANDLER_TYPES.table,
//     successMessage: 'Player MFA removed successfully'
//   })
// }

// export const getLoginLogs = (data) => {
//   return axiosInstance(METHOD_TYPES.get, '/users/login-log', {}, {
//     server: microServices.USER_URL,
//     loader: LOADER_HANDLER_TYPES.table,
//     params: data
//   })
// }

export const getOnlineHosts = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/online-hosts', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}
export const depositAmountForHostService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/host/wallet/add-money', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Deposited successfully'
  })
}
