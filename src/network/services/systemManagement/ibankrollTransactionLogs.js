import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from '../../apis'

export const fetchIBankrollTransactionLogs = (params) => {
  return axiosInstance(METHOD_TYPES.get, '/ibankroll/transaction-logs', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params
  })
}

export const downloadIBankrollTransactionLogs = (params) => {
  return axiosInstance(METHOD_TYPES.get, '/ibankroll/transaction-logs/download', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    params,
    responseType: 'blob'
  })
}
