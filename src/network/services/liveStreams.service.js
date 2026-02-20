import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'utils/constants/index'
import axiosInstance, { microServices } from 'network/apis'
import { SuccessMessage } from 'helpers/messages'

/**
 * Service to update live-streams details
 */
export const updateLiveStreamsService = (liveStreamData) => {
  return axiosInstance(METHOD_TYPES.put, '/host/stream', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    params: liveStreamData,
    successMessage: SuccessMessage.bannerDetailsUpdated
  })
}

/**
 * Service to upload live stream videos
 * @param {object} data - object contains all required properties to create new banner
 */
export const createLiveStreamsService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/host/upload-video', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: 'Video uploaded successfully'
  })
}

/**
 * Service to upload live stream videos
 * @param {object} data - object contains all required properties to create new banner
 */
export const addVideoToStreamDirectoryService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/host/add-video-to-directory', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    headers: { 'Content-Type': 'multipart/form-data', Accept: '*/*' },
    successMessage: 'Video uploaded successfully'
  })
}

/**
 * Service to fetch all live-streams
 */
export const getAllLiveStreamsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/list-video', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.tableForStream,
    params: data
  })
}

/**
 * Service to fetch all videos from video directory
 */
export const getAllVideosFromVideoDirectoryService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/list-video-from-directory', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.tableForStream,
    params: data
  })
}

/**
 * Service to delete live-streams
 */
export const deleteLiveStreamsService = (meetingId) => {
  return axiosInstance(METHOD_TYPES.delete, '/host/delete-stream', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit,
    params: { meetingId }
  })
}

/**
 * Service to fetch active live streams
 */
export const getActiveLiveStreamsService = (data) => {
  return axiosInstance(METHOD_TYPES.get, '/host/active-live-streams', {}, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.table,
    params: data
  })
}

/**
 * Service to end a live stream
 */
export const endLiveStreamService = (data) => {
  return axiosInstance(METHOD_TYPES.post, '/host/end-live-stream', data, {
    server: microServices.USER_URL,
    loader: LOADER_HANDLER_TYPES.submit
  })
}
