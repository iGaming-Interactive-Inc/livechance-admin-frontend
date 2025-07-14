import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants'
import axiosInstance, { microServices } from 'network/apis'

export const getBecomePartnersService = (data) => {
  return axiosInstance(METHOD_TYPES.get, 'partners/get-partners', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}
