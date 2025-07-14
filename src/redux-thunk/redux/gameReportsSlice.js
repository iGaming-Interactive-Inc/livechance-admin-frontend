import { createSlice } from '@reduxjs/toolkit'
import { fetchCrashGameReport } from 'redux-thunk/thunk/gameReports'

const initialState = {
  crashGameReport: null
}

const gameReportsSlice = createSlice({
  name: 'gameReportsSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchCrashGameReport.fulfilled, (state, action) => {
        return {
          ...state,
          crashGameReport: action.payload
        }
      })
  }
})

export default gameReportsSlice.reducer
