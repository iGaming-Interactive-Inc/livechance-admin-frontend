import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'

/**
 * Service to get Subscribed User details
 */
export const getAllSubscribedUsersService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/users/list-visited-user-details', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}
