import { createSlice } from '@reduxjs/toolkit'
import { getIBankrollTransactionLogs } from 'redux-thunk/thunk/systemManagement.js/ibankrollTransactionLogs'

const initialState = {
  loading: false,
  logs: null
}

const ibankrollTransactionLogsSlice = createSlice({
  name: 'ibankrollTransactionLogs',
  initialState,
  extraReducers: builder => {
    builder
      .addCase(getIBankrollTransactionLogs.pending, (state) => ({
        ...state,
        loading: true
      }))
      .addCase(getIBankrollTransactionLogs.fulfilled, (state, action) => ({
        ...state,
        loading: false,
        logs: action.payload
      }))
      .addCase(getIBankrollTransactionLogs.rejected, (state) => ({
        ...state,
        loading: false
      }))
  }
})

export default ibankrollTransactionLogsSlice?.reducer
