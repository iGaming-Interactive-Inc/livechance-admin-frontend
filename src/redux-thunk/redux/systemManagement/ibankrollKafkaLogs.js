import { createSlice } from '@reduxjs/toolkit'
import { getIBankrollKafkaLogs } from 'redux-thunk/thunk/systemManagement.js/ibankrollKafkaLogs'

const initialState = {
  loading: false,
  logs: null
}

const ibankrollKafkaLogsSlice = createSlice({
  name: 'ibankrollKafkaLogs',
  initialState,
  extraReducers: builder => {
    builder
      .addCase(getIBankrollKafkaLogs.pending, (state) => ({
        ...state,
        loading: true
      }))
      .addCase(getIBankrollKafkaLogs.fulfilled, (state, action) => ({
        ...state,
        loading: false,
        logs: action.payload
      }))
      .addCase(getIBankrollKafkaLogs.rejected, (state) => ({
        ...state,
        loading: false
      }))
  }
})

export default ibankrollKafkaLogsSlice?.reducer
