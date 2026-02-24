import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from '../../apis'

export const fetchIBankrollKafkaLogs = (params) => {
  return axiosInstance(METHOD_TYPES.get, '/ibankroll/kafka-logs', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params
  })
}

export const downloadIBankrollKafkaLogs = (params) => {
  return axiosInstance(METHOD_TYPES.get, '/ibankroll/kafka-logs/download', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    params,
    responseType: 'blob'
  })
}
