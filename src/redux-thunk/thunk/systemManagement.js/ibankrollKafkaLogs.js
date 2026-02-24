import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchIBankrollKafkaLogs } from 'network/services/systemManagement/ibankrollKafkaLogs'

export const getIBankrollKafkaLogs = createAsyncThunk(
  'ibankrollKafkaLogs/list',
  async (data, thunkApi) => {
    try {
      const res = await fetchIBankrollKafkaLogs(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0]?.description)
    }
  }
)
