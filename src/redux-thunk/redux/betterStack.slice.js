import { createSlice } from '@reduxjs/toolkit'
import { fetchAllIntegrations, fetchSingleMonitorDetails } from 'redux-thunk/thunk/betterStack.thunk'

const initialState = {
  loading: false,
  allIntegration: null,
  singleMonitoringDetails: null
}

const betterStack = createSlice({
  name: 'betterStackSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllIntegrations.pending, (state, action) => {
        return {
          ...state,
          loading: true
        }
      })
      .addCase(fetchAllIntegrations.fulfilled, (state, action) => {
        return {
          ...state,
          loading: false,
          allIntegration: action.payload
        }
      })
      .addCase(fetchAllIntegrations.rejected, (state, action) => {
        return {
          ...state,
          loading: false,
          allIntegration: null
        }
      })
      .addCase(fetchSingleMonitorDetails.pending, (state, action) => {
        return {
          ...state,
          loading: true
        }
      })
      .addCase(fetchSingleMonitorDetails.fulfilled, (state, action) => {
        return {
          ...state,
          loading: false,
          singleMonitoringDetails: action.payload
        }
      })
      .addCase(fetchSingleMonitorDetails.rejected, (state, action) => {
        return {
          ...state,
          loading: false,
          singleMonitoringDetails: null
        }
      })
  }
})

export default betterStack.reducer
