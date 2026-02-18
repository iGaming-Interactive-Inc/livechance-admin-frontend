import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'

export const getAllBreezePayoutsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/breeze-payouts', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const releaseBreezePayoutService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/breeze-payouts/release', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Payout released successfully'
  })
}

export const declineBreezePayoutService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/breeze-payouts/decline', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Payout declined successfully'
  })
}
