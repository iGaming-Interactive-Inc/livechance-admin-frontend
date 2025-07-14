import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'

export const createBetterStackIntegrationService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/betterStack/createMonitor', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit
  })
}

export const getAllBetterStackIntegrationService = () => {
  return axiosInstance(METHOD_TYPES.get, '/betterStack/list-all-existing-monitor', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table
  })
}

export const getSingleMonitorDetailsService = (monitorId) => {
  return axiosInstance(METHOD_TYPES.get, '/betterStack/get-a-single-monitor', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: monitorId
  })
}
export const deleteBetterStackIntegrationService = (monitorId) => {
  return axiosInstance(METHOD_TYPES.delete, '/betterStack/delete-monitor', { monitorId }, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { monitorId }
  })
}
