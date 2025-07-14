import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'

/**
 * Service to update referral-bonus details
 */
export const updateReferralBonusDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-referral-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: 'Referral bonus updated successfully'
  })
}

/**
 * Service to get referral-bonus details
 */
export const getReferralBonusDetailService = (referralBonusId) => {
  return axiosInstance(METHOD_TYPES.get, '/bonus/referral-bonus-details', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { referralBonusId }
  })
}

/**
 * Service to fetch all referral-bonus
 */
export const getAllReferralBonusService = () => {
  return axiosInstance(METHOD_TYPES.get, '/bonus/list-referral-bonuses', {}, {
    server: microServices.USER_URL,
    loader: null
  })
}

/**
 * Service to update referral-bonus status
 */
export const updateReferralBonusStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-referral-bonus-status', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Referral bonus status updated successfully'
  })
}

export const getAllRewardBonusService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/bonus/all-rewards', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const updateRewardsStatusService = (bonusData) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-bonus-status', bonusData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Bonus status updated successfully'
  })
}

/**
 * Service to update joining-bonus details
 */
export const updateJoiningBonusDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-joining-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: 'Joining bonus updated successfully'
  })
}

/**
 * Service to get joining-bonus details
 */
export const getJoiningBonusDetailService = (joiningBonusId) => {
  return axiosInstance(METHOD_TYPES.get, '/bonus/joining-bonus-details', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { joiningBonusId }
  })
}

/**
 * Service to fetch all joining-bonus
 */
export const getAllJoiningBonusService = () => {
  return axiosInstance(METHOD_TYPES.get, '/bonus/list-joining-bonus', {}, {
    server: microServices.USER_URL,
    loader: null
  })
}

/**
 * Service to update joining-bonus status
 */
export const updateJoiningBonusStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-joining-bonus-status', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Joining bonus status updated successfully'
  })
}

export const getDepositBonusService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/bonus/deposit-bonus', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const updateDepositBonusStatusService = (bonusData) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-deposit-bonus-status', bonusData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Deposit bonus status updated successfully'
  })
}

export const getRegistrationBonusService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/bonus/registration-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const updateRegistrationBonusStatusService = (bonusData) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-registration-bonus-status', bonusData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Bonus status updated successfully'
  })
}

export const getBonusDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/bonus/bonus-details', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const updateOtherBonusStatusService = (bonusData) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-other-bonus-status', bonusData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    successMessage: 'Bonus status updated successfully'
  })
}

export const createOtherBonusService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/bonus/create-other-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Bonus created successfully'
  })
}

export const updateOtherBonusDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-other-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Bonus updated successfully'
  })
}

export const createDepositBonusService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/bonus/create-deposit-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Bonus created successfully'
  })
}

export const updateDepositBonusDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-deposit-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Bonus updated successfully'
  })
}

export const updateRegistrationBonusDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-registration-bonus', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Registration bonus updated successfully'
  })
}

export const updateBonusDetailsService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/bonus/update-rewards', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Bonus details updated successfully'
  })
}

export const getIndividualPlayerBonusDetailService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/users/get-user-bonus', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}
