import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchIBankrollTransactionLogs } from 'network/services/systemManagement/ibankrollTransactionLogs'

export const getIBankrollTransactionLogs = createAsyncThunk(
  'ibankrollTransactionLogs/list',
  async (data, thunkApi) => {
    try {
      const res = await fetchIBankrollTransactionLogs(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0]?.description)
    }
  }
)
