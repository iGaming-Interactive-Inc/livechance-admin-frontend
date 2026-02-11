import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'
import { SuccessMessage } from 'helpers/messages'

export const getCrashGameReportService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/report/crash-games-report', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getAllGameSettingsService = () => {
  return axiosInstance(METHOD_TYPES.get, '/games/all-game-settings', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table
  })
}

export const updateGameSettingsService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/games/update-game-setting', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: SuccessMessage.gameSettingUpdated
  })
}

export const getAllGamesService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/games/list', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const loadCasinoGamesService = () => {
  return axiosInstance(METHOD_TYPES.post, '/vegas-software/import-games', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table
  })
}

export const getCasinoGamesService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/vegas-software/list-casino-games', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const updateCasinoGameStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/vegas-software/update-casino-game-status', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Game status updated successfully'
  })
}

// To be remove
export const getAllSportsbookGamesService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/nux-game/games', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getGamesProviderService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/casino/providers', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getGamesAggregatorsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/casino/aggregators', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getSportsbettingTransactionsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/nux-game/sportsbook-transactions', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getCasinoTransactionsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/vegas-software/casino-transactions', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getHostTransactionsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/get-transaction', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getHostTipTransactionsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/get-tip-transaction', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const updateGameStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/nux-game/games/update-status', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Game status updated successfully'
  })
}

export const updateGameProviderStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/casino/update-provider-status', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Provider status updated successfully'
  })
}

export const addCountryService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/provider/update', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Add country successfully'
  })
}

export const createGameCategoryService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/casino/create-category', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: 'Category created successfully'
  })
}

export const updateGameCategoryService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/casino/update-category', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: 'Category updated successfully'
  })
}

export const updateCategorySortOrderService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/casino/update-sort-order', { gameCategoryIds: data }, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: SuccessMessage.orderChangedSuccessfully
  })
}

export const updateCasinoCategoryStatusService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/casino/categories-update-status', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: SuccessMessage.statusUpdatedSuccessfully
  })
}

export const getCasinoCatagoriesService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/casino/categories', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const createGameCategoryAssetService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/casino/upload-category-image', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: SuccessMessage.imageUploadedSuccessfully
  })
}

export const getAllSmartSoftCasinoGamesService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/casino/list-games', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const updateGamesSortOrderService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/casino/update-casino-games-sort-order', { gameIds: data }, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: SuccessMessage.orderChangedSuccessfully
  })
}

export const getHostSettledTipTransactionsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/get-settle-tip-transaction', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const getHostUnSettledTipsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/total-tip', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

export const settleHostTipsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/settle-tip-transaction', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    params: data
  })
}

export const updateCasinoGameProviderTypeService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/vegas-software/update-casino-game-providerType', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Game provider type updated successfully'
  })
}

export const updateCasinoGameRtpService = (data) => {
  return axiosInstance(METHOD_TYPES.put, '/vegas-software/update-casino-game-rtp', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    successMessage: 'Game RTP updated successfully'
  })
}
