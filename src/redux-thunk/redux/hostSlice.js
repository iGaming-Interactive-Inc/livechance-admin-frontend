import { createSlice } from '@reduxjs/toolkit'
import { fetchActiveLiveStreams, fetchAllLiveStreams, fetchAllVideosFromVideoDirectory } from 'redux-thunk/thunk/liveStreams'
import { fetchLoginLogs } from 'redux-thunk/thunk/hosts'

const initialState = {
  loginLogs: [],
  loginLogsCount: 0,
  allLiveStreams: null,
  activeLiveStreams: null
}

const hostSlice = createSlice({
  name: 'hostSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchLoginLogs.fulfilled, (state, action) => {
        return {
          ...state,
          loginLogs: action.payload.rows,
          loginLogsCount: action.payload.count
        }
      })
      .addCase(fetchAllLiveStreams.fulfilled, (state, action) => {
        return {
          ...state,
          allLiveStreams: action.payload
        }
      })
      .addCase(fetchAllVideosFromVideoDirectory.fulfilled, (state, action) => {
        return {
          ...state,
          allLiveStreams: action.payload
        }
      })
      .addCase(fetchActiveLiveStreams.fulfilled, (state, action) => {
        return {
          ...state,
          activeLiveStreams: action.payload
        }
      })
  }
})

export default hostSlice.reducer
