import { createAsyncThunk } from '@reduxjs/toolkit'
import { createBetterStackIntegrationService, deleteBetterStackIntegrationService, getAllBetterStackIntegrationService, getSingleMonitorDetailsService } from 'network/services/betterStack.service'

export const fetchAllIntegrations = createAsyncThunk(
  'fetch/betterstack-integration',
  async (data, thunkApi) => {
    try {
      const res = await getAllBetterStackIntegrationService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchSingleMonitorDetails = createAsyncThunk(
  'fetch/single-monitoring-details',
  async (data, thunkApi) => {
    try {
      const res = await getSingleMonitorDetailsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const createBetterStackIntegration = createAsyncThunk(
  'create/betterstack-integration',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await createBetterStackIntegrationService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const deleteBetterStackIntegration = createAsyncThunk(
  'delete/betterstack-integration',
  async ({ monitorId, onSuccess }, thunkApi) => {
    try {
      const res = await deleteBetterStackIntegrationService(monitorId)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
