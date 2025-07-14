import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants'
import axiosInstance, { microServices } from 'network/apis'

/**
 * Service to get user feedback details
 */
export const getUserFeedBackInfoService = (data) => {
  return axiosInstance(METHOD_TYPES.get, 'feedbacks/get-feedbacks', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}
