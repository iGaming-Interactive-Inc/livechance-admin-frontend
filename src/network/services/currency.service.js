import { METHOD_TYPES } from 'utils/constants'
import axiosInstance, { microServices } from 'network/apis'

/**
 * Service to get all currencies
 */
export const getAllCurrenciesService = () => {
  return axiosInstance(METHOD_TYPES.get, '/currencies/list', {}, {
    server: microServices.USER_URL,
    loader: null
  })
}
