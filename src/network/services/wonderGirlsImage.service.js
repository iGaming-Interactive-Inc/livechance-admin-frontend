import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'
import { SuccessMessage } from 'helpers/messages'

/**
 * Service to update wonder-girls details
 */
export const updateWonderGirlDetailsService = (wonderGirlData) => {
  return axiosInstance(METHOD_TYPES.put, '/wonder-girls/update-status', wonderGirlData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    // headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: SuccessMessage.bannerDetailsUpdated
  })
}

/**
 * Service to get wonder-girls details
 */
export const getWonderGirlDetailService = (wonderGirlId) => {
  return axiosInstance(METHOD_TYPES.get, '/wonder-girls/details', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { wonderGirlId }
  })
}

/**
 * Service to create wonder-girls
 * @param {object} data - object contains all required properties to create new banner
 */
export const createWonderGirlService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/wonder-girls/create', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: 'Wonder girls created successfully'
  })
}

/**
 * Service to fetch all wonder-girls
 */
export const getAllWonderGirlsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/wonder-girls/list', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

/**
 * Service to delete wonder-girls
 */
export const deleteWonderGirlService = (wonderGirlId) => {
  return axiosInstance(METHOD_TYPES.delete, '/wonder-girls/delete', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { wonderGirlId }
  })
}
