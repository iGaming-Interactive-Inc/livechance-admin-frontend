import { createAsyncThunk } from '@reduxjs/toolkit'
import { createLiveStreamsService, deleteLiveStreamsService, getAllLiveStreamsService, updateLiveStreamsService } from 'network/services/liveStreams.service'

/**
 * Get All Live Streams Thunk
 */
export const fetchAllLiveStreams = createAsyncThunk(
  'fetch/allLiveStreams',
  async (data, thunkApi) => {
    try {
      const res = await getAllLiveStreamsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Create LiveStreams Thunk
 */
export const createLiveStream = createAsyncThunk(
  'create/liveStream',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await createLiveStreamsService(data)
      onSuccess(res.id)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Update LiveStreams Thunk
 */
export const updateLiveStreams = createAsyncThunk(
  'update/liveStreamDetail',
  async ({ data, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await updateLiveStreamsService(data)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Delete LiveStreams Thunk
 */
export const deleteLiveStream = createAsyncThunk(
  'delete/liveStream',
  async ({ meetingId, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await deleteLiveStreamsService(meetingId)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
