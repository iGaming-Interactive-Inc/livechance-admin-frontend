import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  removePlayerMFAService,
  getLoginLogs
} from 'network/services/players.service'

export const removePlayerMFA = createAsyncThunk(
  'remove/playerMFA',
  async ({ userId, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await removePlayerMFAService(userId)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      handleDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchLoginLogs = createAsyncThunk(
  'fetch/loginLogs',
  async (data, thunkApi) => {
    try {
      const res = await getLoginLogs(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
