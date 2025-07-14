import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'
import { SuccessMessage } from 'helpers/messages'

/**
 * Service to update Game Images details
 */
export const updateGameImagesDetailsService = (gameImageData) => {
  return axiosInstance(METHOD_TYPES.put, '/game-images/update', gameImageData, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: SuccessMessage.bannerDetailsUpdated
  })
}

/**
 * Service to get Game Images details
 */
export const getGameImagesDetailService = (gameId) => {
  return axiosInstance(METHOD_TYPES.get, '/game-images/details', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: { gameId }
  })
}

/**
 * Service to fetch all Game Images
 */
export const getAllGameImagesService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/game-images/list', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}
