import { createSlice } from '@reduxjs/toolkit'
import { fetchAllHosts, fetchHostDetails, fetchOnlineHosts } from 'redux-thunk/thunk/hosts'
import { fetchActiveLiveStreams, fetchAllLiveStreams, fetchAllVideosFromVideoDirectory } from 'redux-thunk/thunk/liveStreams'
import { fetchLoginLogs } from 'redux-thunk/thunk/players'

const initialState = {
  allHosts: null,
  hostDetail: null,
  loginLogs: [],
  onlineHosts: [],
  onlineHostsCount: 0,
  loginLogsCount: 0,
  allLiveStreams: null,
  liveStreamsDetail: null,
  activeLiveStreams: null
}

const hostSlice = createSlice({
  name: 'hostSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllHosts.fulfilled, (state, action) => {
        return {
          ...state,
          allHosts: action.payload
        }
      })
      .addCase(fetchHostDetails.fulfilled, (state, action) => {
        return {
          ...state,
          hostDetail: action.payload
        }
      })
      .addCase(fetchLoginLogs.fulfilled, (state, action) => {
        return {
          ...state,
          loginLogs: action.payload.rows,
          loginLogsCount: action.payload.count
        }
      })
      .addCase(fetchOnlineHosts.fulfilled, (state, action) => {
        return {
          ...state,
          onlineHosts: action.payload.rows,
          onlineHostsCount: action.payload.count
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
