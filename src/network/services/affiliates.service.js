import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'

export const createAffiliateService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/affiliates/create-affiliate', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit
  })
}

export const getAffiliateDetailService = () => {
  return axiosInstance(METHOD_TYPES.get, '/affiliates/affiliate-details', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table
  })
}

export const getAllAffiliateService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/affiliates/all-affiliates', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const deleteAffiliateService = (affiliateId) => {
  return axiosInstance(METHOD_TYPES.delete, `/affiliates/${affiliateId}/delete-affiliate`, {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table
  })
}

export const getAllAffiliatePlayerService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/affiliates/affiliate-users', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getAffiliatesStatsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/affiliates/affiliate-stats', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const createAffiliateCommissionService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/affiliates/create-affiliate-commision-setting', data, {
    server: microServices.USER_URL,
    loader: null
  })
}

export const updateAffiliateCommissionService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/affiliates/update-commision-setting', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Affiliate commission updated successfully'
  })
}

export const getAffiliatesCommissionsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/affiliates/all-settlement', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const settleCommissionService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/affiliates/commision-settlement', data, {
    server: microServices.USER_URL,
    loader: null
  })
}
